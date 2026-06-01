const portfolioItems = [
  {
    id: 1,
    title: { zh: 'LED面罩', en: 'LED Facial Mask' },
    category: 'led',
    desc: { zh: 'AI生成+拍摄落地', en: 'AI + Photography' },
    cover: 'images/led_6.jpg',  // 首图，可自由修改
    images: [
      'images/led_1.jpg',
      'images/led_2.jpg',
      'images/led_3.jpg',
      'images/led_4.jpg',
      'images/led_5.jpg',
      'images/led_6.jpg',
      'images/led_7.jpg',
      'images/led_8.jpg',
      'images/led_9.jpg',
      'images/led_10.jpg',
      'images/led_11.jpg',
      'images/led_12.jpg'
    ]
  },
  {
    id: 2,
    title: { zh: '微波炉烤盘', en: 'Microwave Grill' },
    category: 'grill',
    desc: { zh: 'AI生成+拍摄落地', en: 'AI + Photography' },
    cover: 'images/grill_1.jpg',  // 首图，可自由修改
    images: [
      'images/grill_1.jpg',
      'images/grill_2.jpg',
      'images/grill_3.jpg',
      'images/grill_4.jpg',
      'images/grill_5.jpg',
      'images/grill_6.jpg',
      'images/grill_7.jpg',
      'images/grill_8.jpg',
      'images/grill_9.jpg',
      'images/grill_10.jpg',
      'images/grill_11.jpg',
      'images/grill_12.jpg',
      'images/grill_13.jpg',
      'images/grill_14.jpg',
      'images/grill_15.jpg'
    ]
  },
  {
    id: 3,
    title: { zh: '折叠猫砂盆', en: 'Foldable Litter Box' },
    category: 'litter',
    desc: { zh: 'AI生成+拍摄落地', en: 'AI + Photography' },
    cover: 'images/litter_1.jpg',  // 首图，可自由修改
    images: [
      'images/litter_1.jpg',
      'images/litter_2.jpg',
      'images/litter_3.jpg',
      'images/litter_4.jpg',
      'images/litter_5.jpg',
      'images/litter_6.jpg',
      'images/litter_7.jpg'
    ]
  },
  {
    id: 4,
    title: { zh: '钩针玩偶', en: 'Crochet Doll' },
    category: 'doll',
    desc: { zh: 'AI生成+拍摄落地', en: 'AI + Photography' },
    cover: 'images/doll_10.jpg',  // 首图，可自由修改
    images: [
      'images/doll_1.jpg',
      'images/doll_2.jpg',
      'images/doll_3.jpg',
      'images/doll_4.jpg',
      'images/doll_5.jpg',
      'images/doll_6.jpg',
      'images/doll_7.jpg',
      'images/doll_8.jpg',
      'images/doll_9.jpg',
      'images/doll_10.jpg',
      'images/doll_11.jpg'
    ]
  },
  {
    id: 5,
    title: { zh: '麻将', en: 'Mahjong Set' },
    category: 'mahjong',
    desc: { zh: 'AI生成+拍摄落地', en: 'AI + Photography' },
    cover: 'images/mahjong_6.jpg',  // 首图，可自由修改
    images: [
      'images/mahjong_1.jpg',
      'images/mahjong_2.jpg',
      'images/mahjong_3.jpg',
      'images/mahjong_4.jpg',
      'images/mahjong_5.jpg',
      'images/mahjong_6.jpg',
      'images/mahjong_7.jpg',
      'images/mahjong_8.jpg',
      'images/mahjong_9.jpg',
      'images/mahjong_10.jpg',
      'images/mahjong_11.jpg',
      'images/mahjong_12.jpg',
      'images/mahjong_13.jpg',
      'images/mahjong_14.jpg',
      'images/mahjong_15.jpg',
      'images/mahjong_16.jpg',
      'images/mahjong_17.jpg',
      'images/mahjong_18.jpg',
      'images/mahjong_19.jpg',
      'images/mahjong_20.jpg',
      'images/mahjong_21.jpg',
      'images/mahjong_22.jpg',
      'images/mahjong_23.jpg',
      'images/mahjong_24.jpg',
      'images/mahjong_25.jpg',
      'images/mahjong_26.jpg',
      'images/mahjong_27.jpg',
      'images/mahjong_28.jpg',
      'images/mahjong_29.jpg',
      'images/mahjong_30.jpg',
      'images/mahjong_31.jpg',
      'images/mahjong_32.jpg'
    ]
  },
  {
    id: 6,
    title: { zh: 'HUB', en: 'USB-C HUB' },
    category: 'hub',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/hub_1.jpg',  // 首图，可自由修改
    images: [
      'images/hub_1.jpg',
      'images/hub_2.jpg',
      'images/hub_3.jpg',
      'images/hub_4.jpg',
      'images/hub_5.jpg',
      'images/hub_6.jpg'
    ]
  },
  {
    id: 7,
    title: { zh: '切换器', en: 'HDMI Switch' },
    category: 'switch',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/switch_3.jpg',  // 首图，可自由修改
    images: [
      'images/switch_1.jpg',
      'images/switch_2.jpg',
      'images/switch_3.jpg',
      'images/switch_4.jpg',
      'images/switch_5.jpg',
      'images/switch_6.jpg',
      'images/switch_7.jpg',
      'images/switch_8.jpg'
    ]
  },
  {
    id: 8,
    title: { zh: '周边旗舰店', en: 'Flagship Store' },
    category: 'shop',
    desc: { zh: '品牌VI设计', en: 'Brand Identity' },
    cover: 'images/shop_1.jpg',  // 首图，可自由修改
    images: [
      'images/shop_1.jpg',
      'images/shop_2.jpg',
      'images/shop_3.jpg',
      'images/shop_4.jpg',
      'images/shop_5.jpg',
      'images/shop_6.jpg',
      'images/shop_7.jpg',
      'images/shop_8.jpg'
    ]
  },
  {
    id: 9,
    title: { zh: '小风扇', en: 'Desk Fan' },
    category: 'fan',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/fan_6.jpg',  // 首图，可自由修改
    images: [
      'images/fan_1.jpg',
      'images/fan_2.jpg',
      'images/fan_3.jpg',
      'images/fan_4.jpg',
      'images/fan_5.jpg',
      'images/fan_6.jpg',
      'images/fan_7.jpg'
    ]
  },
  {
    id: 10,
    title: { zh: '手持小风扇', en: 'Handheld Fan' },
    category: 'handfan',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/handfan_1.jpg',  // 首图，可自由修改
    images: [
      'images/handfan_1.jpg',
      'images/handfan_2.jpg',
      'images/handfan_3.jpg',
      'images/handfan_4.jpg',
      'images/handfan_5.jpg',
      'images/handfan_6.jpg',
      'images/handfan_7.jpg',
      'images/handfan_8.jpg'
    ]
  },
  {
    id: 11,
    title: { zh: '拓展坞', en: 'Docking Station' },
    category: 'dock',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/dock_2.jpg',  // 首图，可自由修改
    images: [
      'images/dock_1.jpg',
      'images/dock_2.jpg',
      'images/dock_3.jpg',
      'images/dock_4.jpg',
      'images/dock_5.jpg',
      'images/dock_6.jpg',
      'images/dock_7.jpg'
    ]
  },
  {
    id: 12,
    title: { zh: '机箱托架', en: 'PC Bracket' },
    category: 'bracket',
    desc: { zh: '产品视觉设计', en: 'Product Visual Design' },
    cover: 'images/bracket_1.jpg',  // 首图，可自由修改
    images: [
      'images/bracket_1.jpg',
      'images/bracket_2.jpg',
      'images/bracket_3.jpg',
      'images/bracket_4.jpg',
      'images/bracket_5.jpg',
      'images/bracket_6.jpg',
      'images/bracket_7.jpg'
    ]
  }
];