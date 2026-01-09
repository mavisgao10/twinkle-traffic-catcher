
import { GoogleGenAI, Type } from "@google/genai";
import { Product, TrendAnalysis, ScriptOutput, GroundingSource } from "../types";

export async function analyzeHotContent(description: string): Promise<TrendAnalysis> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `请作为一名资深电商爆款拆解专家，针对24小时内的热点或以下描述内容进行深度分析。
    请基于推荐算法的召回与排序逻辑进行内部建模：
    - 召回层分析：内容如何触发泛流量池推荐（利用视觉冲突、社会化焦虑、BGM节奏、泛话题钩子）。
    - 排序/转化层分析：内容如何通过产品深度特征、细分痛点与精准人群进行特征强匹配。
    
    特别要求：基于洗护/清洁行业特性，请自动研判并匹配最适合该内容的“环境变量”（季节、天气、生活场景），用于后续创意生产。
    内容描述: "${description}"
    
    请输出 JSON 格式的深度报告。`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          scriptStructure: { type: Type.STRING, description: '内容的起承转合转化链路' },
          infoDensity: { type: Type.NUMBER },
          first3sHookScore: { type: Type.NUMBER },
          keyVisuals: { type: Type.ARRAY, items: { type: Type.STRING } },
          musicStyle: { type: Type.STRING },
          conversionStrategy: { type: Type.STRING, description: '如何利用产品深度卖点完成精准人群的收割' },
          hotTags: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedContext: {
            type: Type.OBJECT,
            properties: {
              season: { type: Type.STRING },
              weather: { type: Type.STRING },
              scenario: { type: Type.STRING },
              reasoning: { type: Type.STRING, description: '为何匹配该环境背景的逻辑支撑' }
            },
            required: ["season", "weather", "scenario", "reasoning"]
          }
        },
        required: ["scriptStructure", "infoDensity", "first3sHookScore", "keyVisuals", "musicStyle", "conversionStrategy", "hotTags", "recommendedContext"]
      }
    }
  });

  const analysis: TrendAnalysis = JSON.parse(response.text?.trim() || '{}');
  
  const sources: GroundingSource[] = [];
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (groundingChunks) {
    for (const chunk of groundingChunks) {
      if (chunk.web) {
        sources.push({
          title: chunk.web.title,
          uri: chunk.web.uri
        });
      }
    }
  }
  
  return { ...analysis, sources };
}

export async function generateProductScript(
  analysis: TrendAnalysis,
  product: Product,
  platform: 'Douyin' | 'XHS'
): Promise<ScriptOutput> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const context = analysis.recommendedContext;
  
  const prompt = `你现在是一位顶级电商内容创意总监。请针对洗护/清洁行业，基于“流量召回+深度匹配”逻辑生成高转化全案脚本。
  
  AI 自动耦合的环境变量（核心背景）：
  - 拟定季节：${context?.season || '全季节'}
  - 拟定天气：${context?.weather || '全天候'}
  - 拟定场景：${context?.scenario || '日常使用'}
  
  品牌资产（必须精准植入）：
  - 品牌/系列：${product.brand} ${product.series}
  - 型号/昵称：${product.model}（市场昵称：${product.nickname}）
  - 核心功能点：${product.features.join('、')}
  - 目标人群：${product.targetAudience.join('、')}
  - 核心卖点逻辑：${product.sellingPoints}
  
  创作要求：
  1. 泛人群钩子（召回）：参考“${analysis.scriptStructure}”的开口逻辑。请利用上述匹配的【${context?.season}】和【${context?.weather}】作为视觉/心理钩子（例如：针对梅雨季节的霉味焦虑、换季过敏的粉尘痛点等），迅速拉升流量池。
  2. 精准匹配（排序与转化）：参考“${analysis.conversionStrategy}”。务必在脚本中通过【${product.nickname}】的【${product.features[0]}】等功能点，针对性解决【${product.targetAudience[0]}】的【${product.painPoints[0]}】痛点。
  
  生成要求：
  - 脚本需按秒级拆解。
  - 内容必须具备强种草、引流成交属性。
  - 务必让用户感觉到：在这个特定的环境和天候下，这款产品是为了解决他特定场景的问题而量身定制的。
  - 风格：${platform === 'Douyin' ? '节奏极快、利益点前置、反差巨大、强引导下单' : '审美高级、注重生活细节感、软性种草但带有强烈购买链接引导'}。`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          platform: { type: Type.STRING },
          hook: { type: Type.STRING, description: '核心流量切入点' },
          body: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                duration: { type: Type.NUMBER },
                scene: { type: Type.STRING },
                audio: { type: Type.STRING },
                visual: { type: Type.STRING },
                overlay: { type: Type.STRING }
              }
            }
          },
          caption: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendedMusic: { type: Type.STRING }
        },
        required: ["title", "platform", "hook", "body", "caption", "tags", "recommendedMusic"]
      }
    }
  });

  return JSON.parse(response.text?.trim() || '{}');
}
