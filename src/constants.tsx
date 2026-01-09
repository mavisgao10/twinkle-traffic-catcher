
import { Brand, Product, Category } from './types';

export const DOUYIN_8_AUDIENCES = [
  '新锐白领',
  '资深中产',
  '精致妈妈',
  '小镇青年',
  '小镇中产',
  '都市蓝领',
  '都市银发',
  'Gen Z'
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    brand: Brand.LITTLE_SWAN,
    category: Category.WASHING_MACHINE,
    series: '水魔方',
    model: 'TG100V88WMUI',
    nicknames: ['小蓝鲸', '大白鲸', '超微净泡'],
    features: ['冷水洗涤', '银离子除菌', '超微净泡', '水魔方护色', '智能投放'],
    painPoints: ['深层污渍难洗', '衣物洗后褪色'],
    targetAudience: ['新锐白领', '精致妈妈', '资深中产'],
    sellingPoints: '护色护形，大品牌信赖，国民洗衣机首选。'
  },
  {
    id: '2',
    brand: Brand.MIDEA,
    category: Category.WASHING_MACHINE,
    series: '初见',
    model: 'MD100V11D',
    nicknames: ['小乌梅', '迷你小乌梅', '可爱多'],
    features: ['真丝柔洗', '除螨洗', '巴氏除菌', '全域美学', '纯平嵌入'],
    painPoints: ['贴身衣物细菌多', '精细面料洗坏'],
    targetAudience: ['精致妈妈', 'Gen Z', '小镇中产'],
    sellingPoints: '专为精细面料设计，超薄平嵌，美学与科技并重。'
  },
  {
    id: '3',
    brand: Brand.COLMO,
    category: Category.WASHING_MACHINE,
    series: '星图',
    model: 'CLDQ10',
    nicknames: ['双洗站', '星图大白梨'],
    features: ['AI轻干洗', '超感知交互', '极简美学', '奢享理护', '精准感知'],
    painPoints: ['高端面料难打理', '洗烘时间过长'],
    targetAudience: ['资深中产', '小镇中产'],
    sellingPoints: '墅级理护，顶奢家电代表，AI科技引领。'
  }
];
