import type { RocketDefinition } from '../types'

export const rockets: RocketDefinition[] = [
  {
    id: 'starship',
    name: 'Starship / Super Heavy',
    manufacturer: 'SpaceX',
    configuration: 'Super Heavy booster + Starship ship',
    visualProfile: 'starship',
    defaultPartId: 'starship-heatshield',
    role: '完全复用超重型运输系统，面向地球轨道、月球和火星任务。',
    description:
      '模型按 9 米级直径和约 121 米全箭高度建立，重点表现不锈钢箭体、黑色隔热瓦面、Super Heavy 栅格翼、Ship 前后襟翼和 33 台助推级发动机。',
    status: '试飞与迭代中',
    stats: {
      heightM: 121,
      diameterM: 9,
      serialStages: 2,
      stageConfiguration: 'Super Heavy 助推级 + Starship 上级',
      payloadLeoKg: 100000,
      propellant: '液氧 / 液态甲烷',
      engines: '33 x Raptor booster + 6 x Raptor ship',
    },
    parts: [
      {
        id: 'starship-ship',
        label: 'Starship 上级',
        category: 'stage',
        description:
          '上级既是飞船也是第二级，外形由圆柱段、锥形鼻锥和大面积隔热瓦面组成。',
        facts: ['约 50 米级上级高度', '6 台 Raptor 发动机', '包含载荷舱和再入控制面'],
      },
      {
        id: 'starship-heatshield',
        label: '隔热瓦面',
        category: 'surface',
        description:
          '黑色热防护区域覆盖风向侧，是 Starship 外观最容易识别的特征之一。',
        facts: ['用于再入热防护', '沿飞船一侧纵向布置', '模型以独立面片高亮'],
      },
      {
        id: 'starship-flaps',
        label: '前后襟翼',
        category: 'aero',
        description:
          '前襟翼和后襟翼用于大气层内姿态控制，模型把四片控制面作为一个高亮部件组。',
        facts: ['两片前襟翼靠近鼻锥', '两片后襟翼靠近船体底部', '外形按公开照片比例近似'],
      },
      {
        id: 'starship-booster',
        label: 'Super Heavy 助推级',
        category: 'stage',
        description:
          '助推级承担起飞主推力，圆柱不锈钢箭体下方有发动机裙段，上部有栅格翼。',
        facts: ['约 71 米级助推级高度', '33 台 Raptor 海平面发动机', '计划由发射塔机械臂回收'],
      },
      {
        id: 'starship-gridfins',
        label: '栅格翼',
        category: 'aero',
        description:
          '四片栅格翼位于 Super Heavy 顶部附近，用于助推级返回阶段的气动控制。',
        facts: ['在模型中环绕箭体布置', '用深灰金属材质表现', '支持单独高亮'],
      },
      {
        id: 'starship-engines',
        label: 'Raptor 发动机群',
        category: 'propulsion',
        description:
          '底部发动机群用同心环方式表示 33 台 Raptor 的密集布局，便于从底部角度检查。',
        facts: ['33 台助推级发动机', '液氧/甲烷全流量分级燃烧循环', '模型表现发动机裙段和喷管阵列'],
      },
    ],
    sources: [
      {
        label: 'SpaceX Mars / Starship',
        note: '官方说明 Starship/Super Heavy 系统和 100 吨级可复用入轨能力',
        url: 'https://www.spacex.com/humanspaceflight/mars',
      },
      {
        label: 'Starship Users Guide',
        note: '载荷舱直径、整流罩和任务接口参考',
        url: 'https://spacex.relayto.com/e/starship-users-guide-37uiuuepbks0x',
      },
      {
        label: 'Orbital Radar vehicle reference',
        note: '公开汇总的 121 m / 9 m 当前参考尺寸',
        url: 'https://orbitalradar.com/launch-vehicles/starship',
      },
    ],
  },
  {
    id: 'falcon-9',
    name: 'Falcon 9',
    manufacturer: 'SpaceX',
    configuration: 'Block 5 with payload fairing',
    visualProfile: 'falcon9',
    defaultPartId: 'falcon9-first-stage',
    role: '可复用两级中重型运载火箭，面向卫星、载人飞船和补给任务。',
    description:
      '模型以 70 米总高和 3.7 米芯级直径为约束，加入 5.2 米级整流罩、黑色级间段、栅格翼、折叠着陆腿、纵向管线和九台 Merlin 发动机。',
    status: '现役',
    stats: {
      heightM: 70,
      diameterM: 3.7,
      serialStages: 2,
      stageConfiguration: '一级可回收助推级 + 二级',
      payloadLeoKg: 22800,
      propellant: '液氧 / RP-1',
      engines: '9 x Merlin 1D + 1 x Merlin Vacuum',
    },
    parts: [
      {
        id: 'falcon9-first-stage',
        label: '一级箭体',
        category: 'stage',
        description:
          '一级是可回收主体，承担起飞推力并带有着陆腿、栅格翼和纵向外部管线。',
        facts: ['九台 Merlin 1D 发动机', '铝锂合金贮箱', '模型保留回收构型的外部件'],
      },
      {
        id: 'falcon9-interstage',
        label: '级间段',
        category: 'structure',
        description:
          '黑色复合材料级间段连接一二级，是 Falcon 9 侧视轮廓的关键分界。',
        facts: ['位于一级顶部', '包裹分离机构', '模型以独立黑色圆筒表现'],
      },
      {
        id: 'falcon9-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级由单台 Merlin Vacuum 发动机推进，把载荷送入目标轨道。',
        facts: ['单发动机真空级', '与一级同芯级直径', '上接载荷适配段和整流罩'],
      },
      {
        id: 'falcon9-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '标准整流罩外径大于芯级，模型用加宽圆筒和锥顶表现典型卫星发射构型。',
        facts: ['5.2 米级整流罩', '两半壳结构', '顶部曲线为照片参考近似'],
      },
      {
        id: 'falcon9-gridfins',
        label: '栅格翼',
        category: 'aero',
        description:
          '四片栅格翼用于一级回收再入和着陆前的气动控制。',
        facts: ['位于一级上部', '回收任务特征部件', '高亮时可与一级箭体分离观察'],
      },
      {
        id: 'falcon9-landinglegs',
        label: '着陆腿',
        category: 'recovery',
        description:
          '四条着陆腿以发射时收拢状态贴附在一级下段外壁，模型保留腿罩、铰点和折叠脚垫。',
        facts: ['发射构型为收拢贴附状态', '长条腿罩沿一级外壁布置', '脚垫折叠在发动机裙段附近'],
      },
      {
        id: 'falcon9-engines',
        label: 'Merlin 发动机群',
        category: 'propulsion',
        description:
          '底部九台 Merlin 发动机按八外一内的 Octaweb 布局展示。',
        facts: ['八台环绕一台中心发动机', '海平面发动机群', '模型可从底部旋转查看'],
      },
    ],
    sources: [
      {
        label: 'SpaceX Falcon 9',
        note: '高度、直径、质量和 LEO/GTO/Mars 载荷',
        url: 'https://www.spacex.com/vehicles/falcon-9',
      },
      {
        label: 'Falcon User Guide',
        note: '整流罩尺寸和载荷接口参考',
        url: 'https://www.spacex.com/assets/media/falcon-users-guide-2025-05-09.pdf',
      },
    ],
  },
  {
    id: 'electron',
    name: 'Electron',
    manufacturer: 'Rocket Lab',
    configuration: 'Electron small launch vehicle',
    visualProfile: 'electron',
    defaultPartId: 'electron-carbon-body',
    role: '小型专用发射火箭，为小卫星提供高频次入轨能力。',
    description:
      '模型按 18 米级高度和 1.2 米直径建立，使用黑色碳复合材料箭体、白色整流罩、二级和九台 Rutherford 发动机呈现 Electron 的紧凑比例。',
    status: '现役',
    stats: {
      heightM: 18,
      diameterM: 1.2,
      serialStages: 2,
      stageConfiguration: '一级 + 二级，可选 Kick Stage 执行部署',
      payloadLeoKg: 300,
      propellant: '液氧 / RP-1',
      engines: '9 x Rutherford + 1 x Rutherford Vacuum',
    },
    parts: [
      {
        id: 'electron-carbon-body',
        label: '碳复合材料一级',
        category: 'stage',
        description:
          '黑色一级箭体是 Electron 的标志性视觉特征，模型保留细长比例和底部发动机段。',
        facts: ['碳复合材料结构', '九台 Rutherford 发动机', '小型火箭中极高的发射频率'],
      },
      {
        id: 'electron-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级位于白色过渡段下方，负责轨道插入，比例远小于大型运载火箭。',
        facts: ['单台真空 Rutherford', '电泵循环发动机系列', '与 Kick Stage 可组合执行复杂部署'],
      },
      {
        id: 'electron-fairing',
        label: '整流罩',
        category: 'payload',
        description:
          '白色小直径整流罩保护小卫星载荷，顶部曲线以官方外形照片近似。',
        facts: ['1.2 米级箭体直径', '适配小型卫星', '模型用独立部件高亮'],
      },
      {
        id: 'electron-engines',
        label: 'Rutherford 发动机群',
        category: 'propulsion',
        description:
          '一级底部九台 Rutherford 发动机用环形喷管阵列表示。',
        facts: ['九台一级发动机', '电泵供给是 Electron 的关键工程特点', '底部可旋转查看'],
      },
    ],
    sources: [
      {
        label: 'Rocket Lab Electron',
        note: '官方高度、直径、湿重、级数和 LEO 载荷',
        url: 'https://www.rocketlabusa.com/launch/electron/',
      },
      {
        label: 'Electron Payload User Guide',
        note: '载荷整流罩和接口参考',
        url: 'https://www.rocketlabusa.com/assets/Uploads/Electron-Payload-User-Guide-7.0.pdf',
      },
    ],
  },
  {
    id: 'new-glenn',
    name: 'New Glenn',
    manufacturer: 'Blue Origin',
    configuration: 'Reusable first stage + 7 m fairing',
    visualProfile: 'newGlenn',
    defaultPartId: 'newglenn-fairing',
    role: '大直径重型运载火箭，重点服务高体积商业和机构载荷。',
    description:
      '模型按 98 米级高度和 7 米整流罩/芯级直径建立，表现大体积整流罩、两级结构、七台 BE-4 发动机和可回收一级下段。',
    status: '进入首批飞行任务阶段',
    stats: {
      heightM: 98,
      diameterM: 7,
      serialStages: 2,
      stageConfiguration: '可回收一级 + 二级',
      payloadLeoKg: 45000,
      propellant: '液氧 / 液态甲烷；上级液氢/液氧',
      engines: '7 x BE-4 + 2 x BE-3U',
    },
    parts: [
      {
        id: 'newglenn-fairing',
        label: '7 米整流罩',
        category: 'payload',
        description:
          'New Glenn 的大直径整流罩提供高体积载荷空间，模型把整流罩做成整箭最醒目的上部体量。',
        facts: ['7 米级直径', '面向大体积载荷', '圆柱段和锥顶独立成组'],
      },
      {
        id: 'newglenn-first-stage',
        label: '可回收一级',
        category: 'stage',
        description:
          '一级为大直径可回收助推级，下部包含 BE-4 发动机群和着陆硬件外形。',
        facts: ['七台 BE-4 发动机', '甲烷/液氧推进', '计划海上回收'],
      },
      {
        id: 'newglenn-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级位于整流罩下方，承接一级分离后的轨道插入任务。',
        facts: ['两台 BE-3U 真空发动机', '上级推进剂与一级不同', '模型以白色上级段表现'],
      },
      {
        id: 'newglenn-landinglegs',
        label: '着陆腿',
        category: 'recovery',
        description:
          '可回收一级下段外侧布置着陆腿，模型用六向支柱和脚垫展示回收构型。',
        facts: ['一级回收硬件', '环绕箭体底部', '分解视图中与一级主体拉开'],
      },
      {
        id: 'newglenn-engines',
        label: 'BE-4 发动机群',
        category: 'propulsion',
        description:
          '七台 BE-4 发动机按一中六外排布，模型在底部保留喷管阵列。',
        facts: ['七台一级发动机', '甲烷/液氧推进', '与 Vulcan 同属 BE-4 家族'],
      },
    ],
    sources: [
      {
        label: 'Blue Origin New Glenn',
        note: '官方产品页面和高体积整流罩说明',
        url: 'https://www.blueorigin.com/new-glenn',
      },
      {
        label: 'Blue Origin launch pad debut',
        note: '98 米以上高度与 7 米载荷整流罩',
        url: 'https://www.blueorigin.com/news/blue-origin-debuts-new-glenn-on-our-launch-pad',
      },
    ],
  },
  {
    id: 'ariane-64',
    name: 'Ariane 64',
    manufacturer: 'ArianeGroup / ESA',
    configuration: 'Ariane 6 with 4 ESR boosters',
    visualProfile: 'ariane64',
    defaultPartId: 'ariane-boosters',
    role: '欧洲新一代模块化运载火箭，四助推器构型用于高性能任务。',
    description:
      '模型以 62 米长整流罩构型和 5.4 米上部复合体直径为约束，表现中央芯级、四枚 ESR 固体助推器、上面级和双半整流罩。',
    status: '现役初期',
    stats: {
      heightM: 62,
      diameterM: 5.4,
      serialStages: 2,
      stageConfiguration: '芯级 + 上面级，四枚 ESR 固体助推器',
      payloadLeoKg: 21600,
      propellant: '芯级液氢/液氧 + ESR 固体助推器',
      engines: 'Vulcain 2.1 + Vinci + 4 x ESR',
    },
    parts: [
      {
        id: 'ariane-core',
        label: '中央芯级',
        category: 'stage',
        description:
          '中央芯级沿用氢氧主推进体系，是四枚固体助推器围绕的主结构。',
        facts: ['液氢/液氧芯级', 'Vulcain 2.1 主发动机', '白色箭体配深色分界带'],
      },
      {
        id: 'ariane-boosters',
        label: '四枚 ESR 助推器',
        category: 'booster',
        description:
          'Ariane 64 的四枚固体助推器提供起飞阶段主要推力，也是区分 62/64 构型的核心外观。',
        facts: ['四助推器构型', '起飞推力显著高于 Ariane 62', '模型按十字方位环绕芯级'],
      },
      {
        id: 'ariane-upper',
        label: '上面级',
        category: 'stage',
        description:
          '上面级由 Vinci 发动机推进，支撑多轨道部署和任务灵活性。',
        facts: ['Vinci 可重启发动机', '位于上部复合体下方', '模型用窄段区分芯级与整流罩'],
      },
      {
        id: 'ariane-fairing',
        label: '上部复合体/整流罩',
        category: 'payload',
        description:
          '上部复合体直径 5.4 米，包含两半整流罩和载荷适配结构。',
        facts: ['5.4 米直径', '短/长整流罩构型', '当前模型使用 62 米长整流罩高度'],
      },
      {
        id: 'ariane-engines',
        label: '发动机段',
        category: 'propulsion',
        description:
          '底部发动机段表现中央 Vulcain 发动机和四枚助推器喷管。',
        facts: ['芯级一台 Vulcain', '四枚 ESR 喷管', '适合从底部检查构型'],
      },
    ],
    sources: [
      {
        label: 'ArianeGroup Ariane 6',
        note: 'Ariane 62/64 高度、重量、推力和载荷能力',
        url: 'https://ariane.group/en/space-transportation/ariane-6/',
      },
      {
        label: 'ESA Ariane 6 overview',
        note: '发射器概览和任务资料',
        url: 'https://www.esa.int/Enabling_Support/Space_Transportation/Ariane',
      },
    ],
  },
  {
    id: 'sls-block-1',
    name: 'SLS Block 1',
    manufacturer: 'NASA',
    configuration: 'Core stage + 2 SRBs + Orion',
    visualProfile: 'sls',
    defaultPartId: 'sls-core',
    role: 'NASA 深空载人探索火箭，用于 Artemis 月球任务。',
    description:
      '模型表现橙色泡沫绝热芯级、两枚五段式固体助推器、四台 RS-25 发动机、上面级、Orion 飞船和发射逃逸塔。',
    status: '现役 / Artemis 任务体系',
    stats: {
      heightM: 98,
      diameterM: 8.4,
      serialStages: 2,
      stageConfiguration: '芯级 + 上面级，双五段式固体助推器',
      payloadLeoKg: 95000,
      propellant: '芯级液氢/液氧 + 固体助推器',
      engines: '4 x RS-25 + 2 x five-segment SRB',
    },
    parts: [
      {
        id: 'sls-core',
        label: '橙色芯级',
        category: 'stage',
        description:
          'SLS 芯级覆盖橙色喷涂泡沫绝热层，直径与航天飞机外贮箱相同，是整箭视觉中心。',
        facts: ['212 英尺级芯级高度', '27.6 英尺级芯级直径', '储存液氢和液氧'],
      },
      {
        id: 'sls-boosters',
        label: '五段式固体助推器',
        category: 'booster',
        description:
          '两枚白色固体助推器布置在芯级两侧，起飞阶段提供主要推力。',
        facts: ['两枚侧挂助推器', '五段式固体发动机', '黑色分段带用于外观识别'],
      },
      {
        id: 'sls-upper',
        label: '上面级与适配器',
        category: 'stage',
        description:
          '上面级和锥形适配器连接芯级与 Orion 飞船，模型保留阶梯式上部轮廓。',
        facts: ['Block 1 使用 ICPS', '连接 Orion 服务舱', '白色结构与橙色芯级形成对比'],
      },
      {
        id: 'sls-orion',
        label: 'Orion 与逃逸塔',
        category: 'crew',
        description:
          '顶部 Orion 飞船和发射逃逸塔是载人深空任务构型的关键识别元素。',
        facts: ['Orion 载人飞船', '发射逃逸系统位于顶部', '逃逸塔并入顶部组件高亮'],
      },
      {
        id: 'sls-engines',
        label: 'RS-25 发动机',
        category: 'propulsion',
        description:
          '芯级底部四台 RS-25 发动机从航天飞机发动机体系发展而来，模型按四点布局表现。',
        facts: ['四台 RS-25', '液氢/液氧发动机', '底部和助推器喷管可一起观察'],
      },
    ],
    sources: [
      {
        label: 'NASA SLS core stage',
        note: '芯级高度、直径、发动机和结构说明',
        url: 'https://www.nasa.gov/reference/sls-space-launch-system-core-stage',
      },
      {
        label: 'NASA SLS reference',
        note: 'SLS 总体任务和构型资料',
        url: 'https://www.nasa.gov/reference/space-launch-system',
      },
    ],
  },
  {
    id: 'vulcan-vc6',
    name: 'Vulcan Centaur VC6',
    manufacturer: 'United Launch Alliance',
    configuration: 'Vulcan + Centaur V + 6 SRBs',
    visualProfile: 'vulcan',
    defaultPartId: 'vulcan-boosters',
    role: 'ULA 新一代模块化运载火箭，VC6 构型用于高能量和高载荷任务。',
    description:
      '模型以 5.4 米芯级和六枚 GEM 63XL 固体助推器为核心外观，表现蓝色品牌段、Centaur V 上面级、大直径整流罩和两台 BE-4 发动机。',
    status: '现役初期',
    stats: {
      heightM: 61.6,
      diameterM: 5.4,
      serialStages: 2,
      stageConfiguration: 'Vulcan 芯级 + Centaur V，上挂六枚 GEM 63XL',
      payloadLeoKg: 27200,
      propellant: '一级液氧/甲烷；上级液氢/液氧；固体助推器',
      engines: '2 x BE-4 + Centaur V RL10 + 6 x GEM 63XL',
    },
    parts: [
      {
        id: 'vulcan-core',
        label: 'Vulcan 芯级',
        category: 'stage',
        description:
          '5.4 米直径芯级使用两台 BE-4 发动机，是 Vulcan 与旧 Atlas/Delta 系列的主要代际变化。',
        facts: ['5.4 米芯级直径', '两台 BE-4', '甲烷/液氧推进'],
      },
      {
        id: 'vulcan-boosters',
        label: '六枚 GEM 63XL',
        category: 'booster',
        description:
          'VC6 构型的六枚固体助推器环绕芯级布置，显著改变侧面轮廓和起飞性能。',
        facts: ['最多六枚固体助推器', '本模型显示 VC6', '可与无助推器构型后续扩展对比'],
      },
      {
        id: 'vulcan-centaur',
        label: 'Centaur V 上面级',
        category: 'stage',
        description:
          'Centaur V 位于整流罩下方，负责高能轨道任务，模型以窄白色上级段表现。',
        facts: ['液氢/液氧上面级', '面向高能任务', '上接大直径整流罩'],
      },
      {
        id: 'vulcan-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '大直径整流罩覆盖 Centaur V 和载荷，外形与芯级共同形成 5.4 米级轮廓。',
        facts: ['5.4 米级整流罩', '多种长度构型', '模型使用标准高构型近似'],
      },
      {
        id: 'vulcan-engines',
        label: 'BE-4 发动机',
        category: 'propulsion',
        description:
          '底部两台 BE-4 发动机沿横向布置，模型保留双喷管布局。',
        facts: ['两台 BE-4', '与 New Glenn 一级发动机同家族', '底部喷管可高亮'],
      },
    ],
    sources: [
      {
        label: 'ULA Vulcan Centaur PDF',
        note: '芯级直径、整流罩和构型资料',
        url: 'https://www.ulalaunch.com/docs/default-source/rockets/vulcancentaur.pdf',
      },
      {
        label: 'Orbital Radar Vulcan reference',
        note: '公开汇总的高度、直径和 VC6 LEO 载荷',
        url: 'https://orbitalradar.com/launch-vehicles/vulcan-centaur',
      },
    ],
  },
  {
    id: 'long-march-5',
    name: 'Long March 5',
    manufacturer: 'CASC / CALT',
    configuration: 'CZ-5 with 4 liquid boosters',
    visualProfile: 'longMarch5',
    defaultPartId: 'longmarch5-boosters',
    role: '中国现役重型运载火箭，承担深空探测、高轨道大型卫星和重型载荷发射任务。',
    description:
      '模型按 57 米级总高、5 米芯级和四枚 3.35 米液体助推器建立，表现宽芯级、捆绑助推器、低温上面级、5.2 米级整流罩和红色中国航天涂装分区。',
    status: '现役',
    stats: {
      heightM: 57,
      diameterM: 5,
      serialStages: 2,
      stageConfiguration: '芯一级 + 低温上面级，四枚液体助推器',
      payloadLeoKg: 25000,
      propellant: '芯级液氢/液氧；助推器液氧 / RP-1',
      engines: '2 x YF-77 + 8 x YF-100 + YF-75D upper stage',
    },
    parts: [
      {
        id: 'longmarch5-core',
        label: '5 米芯级',
        category: 'stage',
        description:
          '中央芯级采用 5 米级大直径低温贮箱，是长征五号重型能力的主体结构。',
        facts: ['5 米芯级直径', '液氢/液氧推进', '白色箭体配红色任务涂装'],
      },
      {
        id: 'longmarch5-boosters',
        label: '四枚液体助推器',
        category: 'booster',
        description:
          '四枚 3.35 米直径助推器环绕芯级布置，形成长征五号最明显的底部宽体轮廓。',
        facts: ['四枚捆绑助推器', '每枚助推器使用 YF-100 系列发动机', '模型按十字方位环绕芯级'],
      },
      {
        id: 'longmarch5-upper',
        label: '低温上面级',
        category: 'stage',
        description:
          '上面级位于整流罩下方，支撑高能轨道和深空任务的入轨需求。',
        facts: ['用于高轨道和深空发射', '与整流罩之间有明显黑色分界带', '模型可单独高亮'],
      },
      {
        id: 'longmarch5-fairing',
        label: '5.2 米级整流罩',
        category: 'payload',
        description:
          '大直径整流罩包覆探测器或大型卫星，顶部轮廓按公开照片的长锥形比例近似。',
        facts: ['适配大型深空探测器', '常见于嫦娥、天问等任务', '模型以独立上部复合体表现'],
      },
      {
        id: 'longmarch5-engines',
        label: 'YF 发动机群',
        category: 'propulsion',
        description:
          '底部同时表现芯级 YF-77 和助推器 YF-100 发动机位置，便于从下方观察捆绑布局。',
        facts: ['芯级两台 YF-77', '四枚助推器合计八台 YF-100', '高亮时可检查底部喷管阵列'],
      },
    ],
    sources: [
      {
        label: 'CNSA Long March-5',
        note: '25 吨 LEO、14 吨 GTO 运载能力',
        url: 'https://www.cnsa.gov.cn/english/n6465715/n6465718/c6476925/content.html',
      },
      {
        label: 'CNSA Chang’e 6 launch report',
        note: '57 米级高度和长征五号任务参考',
        url: 'https://www.cnsa.gov.cn/english/n6465652/n6465653/c10522498/content.html',
      },
    ],
  },
  {
    id: 'long-march-5b',
    name: 'Long March 5B',
    manufacturer: 'CASC / CALT',
    configuration: 'CZ-5B one-core heavy-lift station launcher',
    visualProfile: 'longMarch5B',
    defaultPartId: 'longmarch5b-fairing',
    role: '中国空间站舱段发射主力构型，用于把大型低轨舱段和重型载荷直接送入近地轨道。',
    description:
      '模型按约 53.7 米总长、5 米芯级、四枚 3.35 米助推器和 20.5 米长整流罩建立，突出长五B没有常规二级、上部复合体体积巨大的构型特征。',
    status: '现役',
    stats: {
      heightM: 53.7,
      diameterM: 5,
      serialStages: 1,
      stageConfiguration: '芯级直接入轨，四枚液体助推器；一级半构型',
      payloadLeoKg: 22000,
      propellant: '芯级液氢/液氧；助推器液氧 / RP-1',
      engines: '2 x YF-77 + 8 x YF-100',
    },
    parts: [
      {
        id: 'longmarch5b-core',
        label: '入轨芯级',
        category: 'stage',
        description:
          '长征五号B使用大型芯级直接参与入轨，是它区别于常规两级构型的核心特征。',
        facts: ['5 米芯级', '液氢/液氧推进', '模型不设置常规二级'],
      },
      {
        id: 'longmarch5b-boosters',
        label: '四枚助推器',
        category: 'booster',
        description:
          '四枚液体助推器提供起飞阶段推力，底部宽体视觉与长征五号相同。',
        facts: ['3.35 米级助推器', '四向捆绑布局', '起飞段主推力来源之一'],
      },
      {
        id: 'longmarch5b-adapter',
        label: '舱段适配区',
        category: 'structure',
        description:
          '适配区连接芯级和超长整流罩，用于承接空间站舱段或大型低轨载荷。',
        facts: ['位于芯级上方', '模型以黑色分界和白色过渡段表现', '可与整流罩分解查看'],
      },
      {
        id: 'longmarch5b-fairing',
        label: '20.5 米长整流罩',
        category: 'payload',
        description:
          '超长整流罩用于容纳空间站核心舱、实验舱等大型低轨载荷，是长五B最醒目的识别特征。',
        facts: ['约 20.5 米长', '5.2 米级直径', '空间站舱段发射构型'],
      },
      {
        id: 'longmarch5b-engines',
        label: '底部发动机群',
        category: 'propulsion',
        description:
          '底部展示芯级两台低温发动机和四枚助推器喷管位置，强化一芯四助推器布局。',
        facts: ['芯级两台 YF-77', '助推器发动机环绕外侧', '底视角可检查喷管排布'],
      },
    ],
    sources: [
      {
        label: 'CNSA Long March-5B report',
        note: '53.7 米长度、5 米芯级、3.35 米助推器、20.5 米整流罩',
        url: 'https://www.cnsa.gov.cn/english/n6465652/n6465653/c6809587/content.html',
      },
      {
        label: 'China Manned Space Long March 5B',
        note: '空间站舱段发射构型参考',
        url: 'https://en.cmse.gov.cn/constitutes/longmarch5b/',
      },
    ],
  },
  {
    id: 'long-march-7',
    name: 'Long March 7',
    manufacturer: 'CASC / CALT',
    configuration: 'CZ-7 cargo launcher with 4 liquid boosters',
    visualProfile: 'longMarch7',
    defaultPartId: 'longmarch7-boosters',
    role: '面向天舟货运飞船和中型近地轨道任务的新一代液体运载火箭。',
    description:
      '模型按 53.1 米高度和 3.35 米芯级建立，加入四枚 2.25 米级液体助推器、二级、整流罩、红色箭体标识和底部 YF-100/YF-115 发动机区。',
    status: '现役',
    stats: {
      heightM: 53.1,
      diameterM: 3.35,
      serialStages: 2,
      stageConfiguration: '芯一级 + 二级，四枚液体助推器',
      payloadLeoKg: 13500,
      propellant: '液氧 / RP-1',
      engines: '2 x YF-100 core + 4 x YF-100 boosters + YF-115 upper stage',
    },
    parts: [
      {
        id: 'longmarch7-core',
        label: '3.35 米芯级',
        category: 'stage',
        description:
          '长征七号中央芯级使用新一代煤油液氧推进体系，是天舟货运任务的主力箭体。',
        facts: ['3.35 米芯级直径', '液氧/RP-1 推进', '与旧一代高毒推进剂火箭形成代际差异'],
      },
      {
        id: 'longmarch7-boosters',
        label: '四枚液体助推器',
        category: 'booster',
        description:
          '四枚细长助推器环绕芯级，使长征七号在中型火箭中保持较强起飞推力。',
        facts: ['四助推器构型', '助推器直径约 2.25 米级', '模型按公开外形比例近似'],
      },
      {
        id: 'longmarch7-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级位于芯级上方，完成货运飞船或中型载荷的入轨推进。',
        facts: ['YF-115 系列上级发动机', '二级与芯级同轴', '模型以窄白色段和黑色分界带区分'],
      },
      {
        id: 'longmarch7-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '整流罩保护天舟货运飞船或其他中型载荷，顶部外形按发射照片近似。',
        facts: ['服务天舟任务', '顶部圆锥过渡明显', '可在分解视图中与二级拉开'],
      },
      {
        id: 'longmarch7-engines',
        label: '发动机段',
        category: 'propulsion',
        description:
          '底部表现芯级双发动机和四枚助推器喷管，便于识别一芯四助推构型。',
        facts: ['芯级两台 YF-100', '四枚助推器各有发动机', '底部高亮显示整组喷管'],
      },
    ],
    sources: [
      {
        label: 'Chinese Academy of Sciences',
        note: '53.1 米长度、3.35 米直径、13.5 吨 LEO 运载能力',
        url: 'https://english.cas.cn/newsroom/archive/china_archive/cn2014/201412/t20141226_133642.shtml',
      },
      {
        label: 'China Daily Long March family',
        note: '长征七号货运飞船任务定位和公开参数',
        url: 'https://www.chinadaily.com.cn/china/2017-07/02/content_29962850_2.htm',
      },
    ],
  },
  {
    id: 'long-march-2f',
    name: 'Long March 2F',
    manufacturer: 'CASC / CALT',
    configuration: 'Crew-rated CZ-2F with Shenzhou fairing',
    visualProfile: 'longMarch2F',
    defaultPartId: 'longmarch2f-escape',
    role: '中国载人航天的神舟发射火箭，重点特征是载人整流罩、逃逸塔和四枚捆绑助推器。',
    description:
      '模型按 58.34 米总长、3.35 米芯级、四枚 2.5 米助推器和载人逃逸系统建立，表现神舟任务中最典型的长征二号F外形。',
    status: '现役 / 载人任务',
    stats: {
      heightM: 58.34,
      diameterM: 3.35,
      serialStages: 2,
      stageConfiguration: '一级 + 二级，四枚液体助推器与载人逃逸系统',
      payloadLeoKg: 8100,
      propellant: '四氧化二氮 / 偏二甲肼',
      engines: 'YF-21B first stage + 4 boosters + YF-24B second stage',
    },
    parts: [
      {
        id: 'longmarch2f-core',
        label: '一级芯级',
        category: 'stage',
        description:
          '一级芯级与四枚助推器共同提供起飞推力，延续长征二号系列 3.35 米级核心直径。',
        facts: ['3.35 米芯级', '传统常温高沸点推进剂', '模型保留红色纵向标识'],
      },
      {
        id: 'longmarch2f-boosters',
        label: '四枚助推器',
        category: 'booster',
        description:
          '四枚 2.5 米级助推器围绕芯级，是长征二号F底部轮廓的重要组成。',
        facts: ['四枚捆绑助推器', '助推器直径约 2.5 米', '与芯级共同形成起飞构型'],
      },
      {
        id: 'longmarch2f-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级位于助推器和一级上方，继续把神舟飞船送入近地轨道。',
        facts: ['YF-24B 上级发动机组合', '白色箭体配黑色级间带', '位于整流罩下方'],
      },
      {
        id: 'longmarch2f-fairing',
        label: '载人整流罩',
        category: 'crew',
        description:
          '载人整流罩包覆神舟飞船，最大直径约 3.8 米，是长二F载人构型的核心外观。',
        facts: ['神舟飞船发射构型', '最大直径约 3.8 米', '顶部连接逃逸系统'],
      },
      {
        id: 'longmarch2f-escape',
        label: '发射逃逸系统',
        category: 'crew',
        description:
          '顶部逃逸塔用于发射初段紧急逃逸，是载人火箭和普通卫星火箭最直观的区别。',
        facts: ['位于整箭最顶部', '红色塔体便于识别', '模型以细长塔和小喷管近似'],
      },
      {
        id: 'longmarch2f-engines',
        label: '底部发动机段',
        category: 'propulsion',
        description:
          '底部表现芯级和四枚助推器的喷管位置，适合在旋转视角下查看起飞推力布局。',
        facts: ['芯级发动机组', '四枚助推器喷管', '高亮后可与箭体结构分离观察'],
      },
    ],
    sources: [
      {
        label: 'China Manned Space Long March 2F',
        note: '58.34 米长度、3.35 米芯级、2.5 米助推器、8.1 吨神舟载荷',
        url: 'https://en.cmse.gov.cn/constitutes/longmarch2f/',
      },
      {
        label: 'NASA Safety Center reference',
        note: '长征二号F载人构型参考',
        url: 'https://sma.nasa.gov/LaunchVehicle/longmarch2f.html',
      },
    ],
  },
  {
    id: 'zhuque-2',
    name: 'Zhuque-2',
    manufacturer: 'LandSpace',
    configuration: 'Two-stage methalox medium launcher',
    visualProfile: 'zhuque2',
    defaultPartId: 'zhuque2-engines',
    role: '中国商业航天液氧甲烷运载火箭，面向中小型卫星批量入轨和低成本液体发射。',
    description:
      '模型按 49.5 米高度和 3.35 米箭体直径建立，表现两级构型、白蓝涂装、黑色级间段、整流罩和底部四台甲烷发动机。',
    status: '现役 / 商业发射',
    stats: {
      heightM: 49.5,
      diameterM: 3.35,
      serialStages: 2,
      stageConfiguration: '液氧甲烷一级 + 二级',
      payloadLeoKg: 4000,
      propellant: '液氧 / 液态甲烷',
      engines: '4 x TQ-12 first stage + vacuum upper-stage engine',
    },
    parts: [
      {
        id: 'zhuque2-first-stage',
        label: '一级箭体',
        category: 'stage',
        description:
          '一级采用液氧甲烷推进，是朱雀二号商业化低成本液体火箭路线的主体。',
        facts: ['3.35 米箭体直径', '液氧/甲烷推进', '白蓝色涂装按公开照片近似'],
      },
      {
        id: 'zhuque2-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级位于黑色级间段上方，负责轨道插入和载荷部署。',
        facts: ['两级液体火箭', '上级使用真空发动机', '与一级同轴同直径'],
      },
      {
        id: 'zhuque2-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '顶部整流罩包覆商业卫星载荷，模型使用短圆柱加锥顶表现中型火箭外形。',
        facts: ['服务卫星批量部署', '顶部轮廓简洁', '可在分解模式中单独查看'],
      },
      {
        id: 'zhuque2-livery',
        label: '蓝色涂装带',
        category: 'surface',
        description:
          '蓝色涂装带强化朱雀二号在公开发射照片中的识别度，也能在结构视图中关闭观察灰模。',
        facts: ['商业航天品牌识别', '沿箭体纵向与环向组合', '模型可切换涂装/结构视图'],
      },
      {
        id: 'zhuque2-engines',
        label: '甲烷发动机群',
        category: 'propulsion',
        description:
          '底部四台甲烷发动机按四点布局表示，是朱雀二号区别于传统煤油或高毒推进剂火箭的关键部件。',
        facts: ['一级四台 TQ-12 系列发动机', '液氧/甲烷推进', '底部可旋转检查喷管'],
      },
    ],
    sources: [
      {
        label: 'State Council Zhuque-2 report',
        note: '49.5 米高度、3.35 米直径、液氧甲烷两级构型',
        url: 'https://english.www.gov.cn/news/202307/12/content_WS64ae3ff6c6d0868f4e8ddb66.html',
      },
      {
        label: 'State Council Zhuque-2 satellite launch',
        note: '500 km SSO 1.5 吨和改进型 4 吨能力说明',
        url: 'https://english.www.gov.cn/news/202312/10/content_WS6574feedc6d0868f4e8e2084.html',
      },
    ],
  },
  {
    id: 'zhuque-3',
    name: 'Zhuque-3',
    manufacturer: 'LandSpace / 蓝箭航天',
    configuration: 'Two-stage reusable methalox with grid fins and landing legs',
    visualProfile: 'zhuque3',
    defaultPartId: 'zhuque3-first-stage',
    role: '可复用两级液氧甲烷中型运载火箭，对标 Falcon 9，面向大规模星座组网与商业发射。',
    description:
      '模型按 4.5 米直径和约 66 米全箭高度建立，重点表现一级可回收构型：栅格翼、折叠着陆腿、9 台 TQ-12B 甲烷发动机，以及白色箭体加蓝色品牌涂装。',
    status: '首飞前测试阶段（2025 年底完成关键测试）',
    stats: {
      heightM: 66,
      diameterM: 4.5,
      serialStages: 2,
      stageConfiguration: '一级可回收 + 二级',
      payloadLeoKg: 18500,
      propellant: '液氧 / 液态甲烷',
      engines: '9 x TQ-12B (一级) + 1 x TQ-12B 真空版 (二级)',
    },
    parts: [
      {
        id: 'zhuque3-first-stage',
        label: '一级箭体',
        category: 'stage',
        description:
          '一级是可回收主体，承担起飞主推力并带有着陆腿、栅格翼，设计可重复使用至少 20 次。',
        facts: ['9 台 TQ-12B 甲烷发动机', '4.5 米箭体直径', '一级设计可回收复用 20 次以上'],
      },
      {
        id: 'zhuque3-gridfins',
        label: '栅格翼',
        category: 'aero',
        description:
          '四片栅格翼位于一级顶部附近，用于一级返回再入与着陆前的气动控制，是可复用构型的关键标志。',
        facts: ['位于一级上部', '回收任务特征部件', '可在分解模式单独观察'],
      },
      {
        id: 'zhuque3-landinglegs',
        label: '着陆腿',
        category: 'recovery',
        description:
          '四条着陆腿以发射时收拢状态贴附在一级下段外壁，落地前展开支撑一级垂直回收。',
        facts: ['发射构型为收拢贴附状态', '长条腿罩沿一级外壁布置', '脚垫折叠在发动机裙段附近'],
      },
      {
        id: 'zhuque3-second-stage',
        label: '二级',
        category: 'stage',
        description:
          '二级由单台真空版 TQ-12B 发动机推进，把载荷送入目标轨道，与一级同箭体直径。',
        facts: ['单台真空级甲烷发动机', '与一级同 4.5 米直径', '上接级间段和整流罩'],
      },
      {
        id: 'zhuque3-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '标准整流罩外径大于芯级，规划 5.2 米级直径，两半壳结构包覆卫星载荷。',
        facts: ['规划 5.2 米级整流罩', '两半壳结构', '单次可部署多颗卫星'],
      },
      {
        id: 'zhuque3-engines',
        label: 'TQ-12B 发动机群',
        category: 'propulsion',
        description:
          '底部九台 TQ-12B 甲烷发动机按八外一内的布局展示，对标 Octaweb 构型。',
        facts: ['9 台一级甲烷发动机', '液氧/液态甲烷推进', '底部可旋转检查喷管阵列'],
      },
    ],
    sources: [
      {
        label: 'Wikipedia Zhuque-3',
        note: '65.9–66.1 m 高度、4.5 m 直径、液氧甲烷两级构型',
        url: 'https://en.wikipedia.org/wiki/Zhuque-3',
      },
      {
        label: 'State Council Zhuque-3 overview',
        note: '9 台 TQ-12B 发动机、4.5 m 直径、一级可重复使用 20 次',
        url: 'https://english.www.gov.cn/news/202401/20/content_WS65ab1d34c6d0868f4e8e3510.html',
      },
      {
        label: 'CGTN Zhuque-3 maiden flight tests',
        note: '2025 年底首飞前关键测试进展报道',
        url: 'https://news.cgtn.com/news/2025-10-21/China-s-Zhuque-3-reusable-rocket-completes-tests-before-maiden-flight-1HEbjd5jtlu/p.html',
      },
    ],
  },
  {
    id: 'long-march-12',
    name: 'Long March 12',
    manufacturer: 'CASC / 航天科技八院',
    configuration: 'Two-stage kerolox single-core (3.8 m)',
    visualProfile: 'longMarch12',
    defaultPartId: 'longmarch12-core',
    role: '我国首型 3.8 米直径单芯级两级液体运载火箭，面向中低轨和太阳同步轨道任务。',
    description:
      '模型按 3.8 米芯级直径和约 62 米全箭高度建立，表现液氧煤油两级构型：一级 4 台 YF-100J、二级 2 台 YF-115，白色箭体加中国红装饰带。',
    status: '现役（2024-11-30 首飞成功）',
    stats: {
      heightM: 62,
      diameterM: 3.8,
      serialStages: 2,
      stageConfiguration: '两级单芯级',
      payloadLeoKg: 12000,
      propellant: '液氧 / 煤油',
      engines: '4 x YF-100J (一级) + 2 x YF-115 (二级)',
    },
    parts: [
      {
        id: 'longmarch12-core',
        label: '芯一级',
        category: 'stage',
        description:
          '芯一级是 3.8 米直径单芯级主体，承担起飞主推力，使用 4 台泵后摆液氧煤油发动机 YF-100J。',
        facts: ['3.8 米芯级直径', '4 台 YF-100J 液氧煤油发动机', '起飞质量约 430 吨'],
      },
      {
        id: 'longmarch12-second-stage',
        label: '芯二级',
        category: 'stage',
        description:
          '芯二级使用 2 台 YF-115 液氧煤油发动机，与一级同轴同直径，负责轨道插入。',
        facts: ['2 台 YF-115 发动机', '与一级同 3.8 米直径', '富氧分级燃烧循环'],
      },
      {
        id: 'longmarch12-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '标配 5.2 米和 4.2 米两种整流罩，模型使用较宽圆柱加锥顶表现典型卫星发射构型。',
        facts: ['标配 5.2 m / 4.2 m 两种整流罩', '两半壳结构', '服务中大型卫星发射'],
      },
      {
        id: 'longmarch12-livery',
        label: '中国红涂装带',
        category: 'surface',
        description:
          '中国红装饰带强化长征系列在公开发射照片中的识别度，也能在结构视图中关闭观察灰模。',
        facts: ['长征系列品牌识别', '沿箭体纵向布置', '模型可切换涂装/结构视图'],
      },
      {
        id: 'longmarch12-engines',
        label: 'YF-100J 发动机群',
        category: 'propulsion',
        description:
          '底部 4 台 YF-100J 液氧煤油发动机按四点布局展示，是长征十二号单芯级动力的关键特征。',
        facts: ['4 台 YF-100J 发动机', '泵后摆液氧煤油', '单芯级无助推器构型'],
      },
    ],
    sources: [
      {
        label: 'Wikipedia 长征十二号',
        note: '约 62 m 高、3.8 m 直径、液氧煤油两级、首飞 2024-11-30',
        url: 'https://zh.wikipedia.org/zh-cn/%E9%95%BF%E5%BE%81%E5%8D%81%E4%BA%8C%E5%8F%B7%E8%BF%90%E8%BD%BD%E7%81%AB%E7%AE%AD',
      },
      {
        label: '国家航天局 长征十二号',
        note: '4 台 YF-100J + 2 台 YF-115、起飞推力 5000 kN',
        url: 'https://www.cnsa.gov.cn/n6758823/n6758838/c10478220/content.html',
      },
      {
        label: '卫星百科 长征十二号',
        note: 'LEO >12 吨、700 km SSO >6 吨运力数据',
        url: 'https://sat.huijiwiki.com/wiki/%25E9%2595%25BF%25E5%25BE%2581%25E5%258D%2581%25E4%25BA%258C%25E5%258F%25B7',
      },
    ],
  },
  {
    id: 'long-march-12b',
    name: 'Long March 12B',
    manufacturer: 'CASC / 航天科技八院',
    configuration: 'Two-stage kerolox single-core (4.37 m)',
    visualProfile: 'longMarch12B',
    defaultPartId: 'longmarch12b-core',
    role: '长征十二号系列的加大型号，4.37 米直径单芯级，LEO 运力达 20 吨级，面向大规模星座组网。',
    description:
      '模型按 4.37 米芯级直径和约 72 米全箭高度建立，表现全液氧煤油两级构型与更大的整流罩，是 CZ-12 系列运力最强的单芯级火箭。',
    status: '现役（2026-06-01 首飞成功）',
    stats: {
      heightM: 72,
      diameterM: 4.37,
      serialStages: 2,
      stageConfiguration: '两级单芯级（加大型）',
      payloadLeoKg: 20000,
      propellant: '液氧 / 煤油',
      engines: 'YF-102R 系列 (一级) + 液氧煤油真空级 (二级)',
    },
    parts: [
      {
        id: 'longmarch12b-core',
        label: '芯一级',
        category: 'stage',
        description:
          '芯一级是 4.37 米直径加大型单芯级主体，承担起飞主推力，使用 YF-102R 系列液氧煤油发动机。',
        facts: ['4.37 米芯级直径（CZ-12 系列最大）', 'YF-102R 系列液氧煤油发动机', 'LEO 运力 20 吨级'],
      },
      {
        id: 'longmarch12b-second-stage',
        label: '芯二级',
        category: 'stage',
        description:
          '芯二级使用液氧煤油真空发动机，与一级同轴同直径，负责把载荷送入目标轨道。',
        facts: ['液氧煤油真空级', '与一级同 4.37 米直径', '具备多轨道适应能力'],
      },
      {
        id: 'longmarch12b-fairing',
        label: '载荷整流罩',
        category: 'payload',
        description:
          '大型整流罩包覆星座组网卫星载荷，模型使用加宽圆柱加锥顶表现大运力构型。',
        facts: ['大直径整流罩', '服务千帆等星座组网', '单次部署多颗卫星'],
      },
      {
        id: 'longmarch12b-livery',
        label: '中国红涂装带',
        category: 'surface',
        description:
          '中国红装饰带延续长征系列识别度，也能在结构视图中关闭观察灰模。',
        facts: ['长征系列品牌识别', '沿箭体纵向布置', '模型可切换涂装/结构视图'],
      },
      {
        id: 'longmarch12b-engines',
        label: 'YF-102R 发动机群',
        category: 'propulsion',
        description:
          '底部多台 YF-102R 系列液氧煤油发动机按环形布局展示，支撑 20 吨级 LEO 运力。',
        facts: ['YF-102R 系列液氧煤油', '20 吨级 LEO 运力主力', '底部可旋转检查喷管'],
      },
    ],
    sources: [
      {
        label: '新华网 长征十二号乙首飞',
        note: '2026-06-01 首飞成功、4.37 m 直径、20 吨级 LEO',
        url: 'https://www.news.cn/',
      },
      {
        label: '科技日报 长征十二号乙',
        note: '推动商业航天迈向效益最优、星座组网运力',
        url: 'https://www.stdaily.com/',
      },
      {
        label: '卫星百科 长征十二号系列',
        note: 'CZ-12B 4.37 m 直径、约 72 m 高、两级构型',
        url: 'https://sat.huijiwiki.com/wiki/%25E9%2595%25BF%25E5%25BE%2581%25E5%258D%2581%25E4%25BA%258C%25E5%258F%25B7%E7%2594%25B2',
      },
    ],
  },
  {
    id: 'long-march-10b',
    name: 'Long March 10B',
    shortName: 'CZ-10B',
    manufacturer: 'CALT / 中国长征火箭有限公司',
    configuration: 'Two-stage partially reusable CZ-10 derivative with 5 m fairing',
    visualProfile: 'longMarch10B',
    defaultPartId: 'longmarch10b-core',
    role: '长征十号系列的商业货运构型，面向卫星互联网星座等中大型近地轨道发射任务。',
    description:
      '模型按 2026 年 7 月 10 日首飞箭约 63 米总长和 5 米直径重建，表现两级串联构型、一级 7 台液氧煤油发动机、二级单台液氧甲烷发动机、栅格舵、网系回收挂钩，以及首飞箭实拍可见的“中国航天”标识与红山玉龙主题涂装。',
    status: '2026-07-10 首飞成功 / 一级海上网系回收成功',
    stats: {
      heightM: 63,
      diameterM: 5,
      serialStages: 2,
      stageConfiguration: '一级可回收 + 二级甲烷级（无助推器）',
      payloadLeoKg: 16000,
      propellant: '一级液氧 / 煤油；二级液氧 / 甲烷',
      engines: '7 x YF-100K 系列 (一级) + 1 x YF-219 (二级)',
    },
    parts: [
      {
        id: 'longmarch10b-core',
        label: '可回收一级',
        category: 'stage',
        description:
          '一级继承长征十号甲的 5 米级单芯级构型，承担起飞主推力，并保留返回段气动控制与网系回收硬件。',
        facts: ['5 米箭体直径', '7 台 YF-100K 系列液氧煤油发动机', '起飞约 150 秒后一级分离，约 8 分钟后完成网系捕获'],
      },
      {
        id: 'longmarch10b-interstage',
        label: '级间段',
        category: 'structure',
        description:
          '级间段连接可回收一级和二级，模型用深色环带强调两级分界与分离位置。',
        facts: ['位于一级顶部', '承接二级甲烷级', '分解视图中可识别一二级分界'],
      },
      {
        id: 'longmarch10b-second-stage',
        label: '二级甲烷级',
        category: 'stage',
        description:
          '二级使用单台液氧甲烷发动机，首飞中完成主飞行、滑行调姿和二次点火，将卫星精确送入预定轨道。',
        facts: ['1 台 YF-219 发动机', '液氧/甲烷推进', '首飞验证甲烷自生增压与高空多次点火'],
      },
      {
        id: 'longmarch10b-fairing',
        label: '5 米级整流罩',
        category: 'payload',
        description:
          '整流罩保护卫星互联网等商业载荷，模型以首飞箭约 63 米总长为约束，并用连续卵形曲线还原更圆润的头部轮廓。',
        facts: ['5 米级整流罩', '首飞箭全箭长度约 63 米', '面向星座组网和大型商业卫星'],
      },
      {
        id: 'longmarch10b-gridfins',
        label: '栅格舵',
        category: 'aero',
        description:
          '四片栅格舵位于一级上段，在返回阶段展开并提供气动控制。模型用径向水平伸出的格栅框架表现其镂空结构。',
        facts: ['位于一级上段', '返回段姿态控制部件', '四片栅格舵与回收挂钩交错布置'],
      },
      {
        id: 'longmarch10b-recovery-hooks',
        label: '网系回收挂钩',
        category: 'recovery',
        description:
          '一级下降末段通过四组挂钩与“领航者”号海上平台的井字形绳索配合，首飞任务已完成全球首次运载火箭网系回收。',
        facts: ['无着陆腿的网系捕获路线', '与栅格舵错开 45 度布置', '首飞约 8 分钟后完成捕获'],
      },
      {
        id: 'longmarch10b-livery',
        label: '首飞箭主题涂装',
        category: 'surface',
        description:
          '首飞箭以白色箭体为底，一级上段布置品牌标志、一级中下段为“中国航天”字标；二级采用红色红山文化 C 形玉龙主题图形。涂装均沿箭体圆柱面包覆。',
        facts: ['首飞箭实拍涂装参考', '红山玉龙主题图形位于二级白色区域', '点击栅格舵或挂钩可收拢/展开'],
      },
      {
        id: 'longmarch10b-engines',
        label: 'YF-100K 发动机群',
        category: 'propulsion',
        description:
          '底部七台 YF-100K 按一中六外布局展示，表现长征十号系列 5 米级单芯级的起飞动力结构。',
        facts: ['7 台一级发动机', '液氧煤油推进', '底部可旋转检查喷管阵列'],
      },
    ],
    sources: [
      {
        label: '央视新闻：长征十号乙首飞任务圆满成功',
        note: '首飞时间、入轨与网系回收结果，以及 63 m、760 t、890 t 和 16 t LEO 数据',
        url: 'https://www.xhby.net/content/s6a507fb3e4b0b98c2df2ce82.html',
      },
      {
        label: '环球时报：长征十号乙首飞与回收技术详解',
        note: '首飞箭构型、动力、飞行过程、约 8 分钟网系捕获与后续复用计划',
        url: 'https://www.globaltimes.cn/page/202607/1365624.shtml',
      },
      {
        label: '中国航天科技集团：长征十号系列首次海上回收侧记',
        note: '此前低空验证、栅格舵与挂索机构以及海上网系回收技术路线',
        url: 'https://www.spacechina.com/n25/n2014789/n2014809/c4544561/content.html',
      },
    ],
  },
]
