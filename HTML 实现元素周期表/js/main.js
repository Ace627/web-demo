const CATEGORY_META = {
  alkali: { label: '碱金属', color: '#ff6b6b' },
  alkaline: { label: '碱土金属', color: '#ffa94d' },
  transition: { label: '过渡金属', color: '#ffd43b' },
  postTransition: { label: '贫金属', color: '#adb5bd' },
  metalloid: { label: '类金属', color: '#b197fc' },
  nonmetal: { label: '非金属', color: '#4dd0e1' },
  halogen: { label: '卤素', color: '#40c057' },
  noble: { label: '稀有气体', color: '#5b8ff9' },
  lanthanide: { label: '镧系', color: '#c4a7f7' },
  actinide: { label: '锕系', color: '#9775fa' },
}

/* 字段顺序：[原子序数, 符号, 中文名, 相对原子质量, 类别, 周期, 族, 常温状态, 电子排布, 常见用途, 表内行, 表内列] */
const ELEMENT_TUPLES = [
  [1, 'H', '氢', '1.008', 'nonmetal', 1, 1, '气态', '1s¹', '合成氨、燃料电池、石油加氢', 1, 1],
  [2, 'He', '氦', '4.0026', 'noble', 1, 18, '气态', '1s²', '气球充气、超导磁体冷却、检漏', 1, 18],
  [3, 'Li', '锂', '6.94', 'alkali', 2, 1, '固态', '[He] 2s¹', '锂电池、玻璃陶瓷、轻质合金', 2, 1],
  [4, 'Be', '铍', '9.0122', 'alkaline', 2, 2, '固态', '[He] 2s²', '航空航天合金、X 射线窗口', 2, 2],
  [5, 'B', '硼', '10.81', 'metalloid', 2, 13, '固态', '[He] 2s² 2p¹', '玻璃纤维、洗涤剂、半导体掺杂', 2, 13],
  [6, 'C', '碳', '12.011', 'nonmetal', 2, 14, '固态', '[He] 2s² 2p²', '钢铁、石墨电极、有机材料', 2, 14],
  [7, 'N', '氮', '14.007', 'nonmetal', 2, 15, '气态', '[He] 2s² 2p³', '合成氨、食品保鲜、液氮冷冻', 2, 15],
  [8, 'O', '氧', '15.999', 'nonmetal', 2, 16, '气态', '[He] 2s² 2p⁴', '医疗供氧、炼钢、焊接', 2, 16],
  [9, 'F', '氟', '18.998', 'halogen', 2, 17, '气态', '[He] 2s² 2p⁵', '含氟牙膏、制冷剂、特氟龙', 2, 17],
  [10, 'Ne', '氖', '20.180', 'noble', 2, 18, '气态', '[He] 2s² 2p⁶', '霓虹灯、激光器、低温制冷', 2, 18],
  [11, 'Na', '钠', '22.990', 'alkali', 3, 1, '固态', '[Ne] 3s¹', '食盐、钠灯、化工还原剂', 3, 1],
  [12, 'Mg', '镁', '24.305', 'alkaline', 3, 2, '固态', '[Ne] 3s²', '轻合金、烟花、耐火材料', 3, 2],
  [13, 'Al', '铝', '26.982', 'postTransition', 3, 13, '固态', '[Ne] 3s² 3p¹', '易拉罐、建筑型材、导线', 3, 13],
  [14, 'Si', '硅', '28.085', 'metalloid', 3, 14, '固态', '[Ne] 3s² 3p²', '芯片、太阳能电池、玻璃', 3, 14],
  [15, 'P', '磷', '30.974', 'nonmetal', 3, 15, '固态', '[Ne] 3s² 3p³', '化肥、火柴、阻燃剂', 3, 15],
  [16, 'S', '硫', '32.06', 'nonmetal', 3, 16, '固态', '[Ne] 3s² 3p⁴', '硫酸、橡胶硫化、火药', 3, 16],
  [17, 'Cl', '氯', '35.45', 'halogen', 3, 17, '气态', '[Ne] 3s² 3p⁵', '自来水消毒、PVC、漂白剂', 3, 17],
  [18, 'Ar', '氩', '39.948', 'noble', 3, 18, '气态', '[Ne] 3s² 3p⁶', '焊接保护气、灯泡填充、保鲜', 3, 18],

  [19, 'K', '钾', '39.098', 'alkali', 4, 1, '固态', '[Ar] 4s¹', '钾肥、火药、生理电解质', 4, 1],
  [20, 'Ca', '钙', '40.078', 'alkaline', 4, 2, '固态', '[Ar] 4s²', '水泥、石灰、补钙制剂', 4, 2],
  [21, 'Sc', '钪', '44.956', 'transition', 4, 3, '固态', '[Ar] 3d¹ 4s²', '铝合金强化、金属卤化物灯', 4, 3],
  [22, 'Ti', '钛', '47.867', 'transition', 4, 4, '固态', '[Ar] 3d² 4s²', '航空合金、人工关节、钛白粉', 4, 4],
  [23, 'V', '钒', '50.942', 'transition', 4, 5, '固态', '[Ar] 3d³ 4s²', '高强度钢、催化剂、液流电池', 4, 5],
  [24, 'Cr', '铬', '51.996', 'transition', 4, 6, '固态', '[Ar] 3d⁵ 4s¹', '不锈钢、电镀、颜料', 4, 6],
  [25, 'Mn', '锰', '54.938', 'transition', 4, 7, '固态', '[Ar] 3d⁵ 4s²', '炼钢脱氧、干电池、合金', 4, 7],
  [26, 'Fe', '铁', '55.845', 'transition', 4, 8, '固态', '[Ar] 3d⁶ 4s²', '钢铁、磁体、血红蛋白', 4, 8],
  [27, 'Co', '钴', '58.933', 'transition', 4, 9, '固态', '[Ar] 3d⁷ 4s²', '锂电池正极、硬质合金、颜料', 4, 9],
  [28, 'Ni', '镍', '58.693', 'transition', 4, 10, '固态', '[Ar] 3d⁸ 4s²', '不锈钢、电镀、电池', 4, 10],
  [29, 'Cu', '铜', '63.546', 'transition', 4, 11, '固态', '[Ar] 3d¹⁰ 4s¹', '电线、电路板、管件', 4, 11],
  [30, 'Zn', '锌', '65.38', 'transition', 4, 12, '固态', '[Ar] 3d¹⁰ 4s²', '镀锌、黄铜、锌电池', 4, 12],
  [31, 'Ga', '镓', '69.723', 'postTransition', 4, 13, '固态', '[Ar] 3d¹⁰ 4s² 4p¹', '半导体、LED、高温温度计', 4, 13],
  [32, 'Ge', '锗', '72.630', 'metalloid', 4, 14, '固态', '[Ar] 3d¹⁰ 4s² 4p²', '红外光学、光纤、晶体管', 4, 14],
  [33, 'As', '砷', '74.922', 'metalloid', 4, 15, '固态', '[Ar] 3d¹⁰ 4s² 4p³', '半导体掺杂、农药、合金', 4, 15],
  [34, 'Se', '硒', '78.971', 'nonmetal', 4, 16, '固态', '[Ar] 3d¹⁰ 4s² 4p⁴', '复印鼓、玻璃脱色、营养补充', 4, 16],
  [35, 'Br', '溴', '79.904', 'halogen', 4, 17, '液态', '[Ar] 3d¹⁰ 4s² 4p⁵', '阻燃剂、消毒剂、感光材料', 4, 17],
  [36, 'Kr', '氪', '83.798', 'noble', 4, 18, '气态', '[Ar] 3d¹⁰ 4s² 4p⁶', '照明、激光、绝缘气体', 4, 18],

  [37, 'Rb', '铷', '85.468', 'alkali', 5, 1, '固态', '[Kr] 5s¹', '原子钟、光电管、科研', 5, 1],
  [38, 'Sr', '锶', '87.62', 'alkaline', 5, 2, '固态', '[Kr] 5s²', '烟花红色、磁性陶瓷、夜光材料', 5, 2],
  [39, 'Y', '钇', '88.906', 'transition', 5, 3, '固态', '[Kr] 4d¹ 5s²', '荧光粉、高温超导、激光晶体', 5, 3],
  [40, 'Zr', '锆', '91.224', 'transition', 5, 4, '固态', '[Kr] 4d² 5s²', '核燃料包壳、陶瓷、耐火材料', 5, 4],
  [41, 'Nb', '铌', '92.906', 'transition', 5, 5, '固态', '[Kr] 4d⁴ 5s¹', '超导磁体、合金钢、电容器', 5, 5],
  [42, 'Mo', '钼', '95.95', 'transition', 5, 6, '固态', '[Kr] 4d⁵ 5s¹', '合金钢、润滑剂、催化剂', 5, 6],
  [43, 'Tc', '锝', '[98]', 'transition', 5, 7, '固态', '[Kr] 4d⁵ 5s²', '医学显像示踪、腐蚀研究', 5, 7],
  [44, 'Ru', '钌', '101.07', 'transition', 5, 8, '固态', '[Kr] 4d⁷ 5s¹', '电触点、催化剂、电子浆料', 5, 8],
  [45, 'Rh', '铑', '102.91', 'transition', 5, 9, '固态', '[Kr] 4d⁸ 5s¹', '汽车尾气催化、首饰镀层', 5, 9],
  [46, 'Pd', '钯', '106.42', 'transition', 5, 10, '固态', '[Kr] 4d¹⁰', '催化转化器、储氢、电子元件', 5, 10],
  [47, 'Ag', '银', '107.87', 'transition', 5, 11, '固态', '[Kr] 4d¹⁰ 5s¹', '首饰、导电浆料、感光材料', 5, 11],
  [48, 'Cd', '镉', '112.41', 'transition', 5, 12, '固态', '[Kr] 4d¹⁰ 5s²', '镍镉电池、颜料、电镀（已限用）', 5, 12],
  [49, 'In', '铟', '114.82', 'postTransition', 5, 13, '固态', '[Kr] 4d¹⁰ 5s² 5p¹', '触摸屏 ITO、焊料、液晶显示', 5, 13],
  [50, 'Sn', '锡', '118.71', 'postTransition', 5, 14, '固态', '[Kr] 4d¹⁰ 5s² 5p²', '焊料、马口铁、青铜', 5, 14],
  [51, 'Sb', '锑', '121.76', 'metalloid', 5, 15, '固态', '[Kr] 4d¹⁰ 5s² 5p³', '阻燃剂、铅酸电池、合金', 5, 15],
  [52, 'Te', '碲', '127.60', 'metalloid', 5, 16, '固态', '[Kr] 4d¹⁰ 5s² 5p⁴', '热电材料、太阳能电池、合金', 5, 16],
  [53, 'I', '碘', '126.90', 'halogen', 5, 17, '固态', '[Kr] 4d¹⁰ 5s² 5p⁵', '消毒、造影剂、食盐加碘', 5, 17],
  [54, 'Xe', '氙', '131.29', 'noble', 5, 18, '气态', '[Kr] 4d¹⁰ 5s² 5p⁶', '闪光灯、离子推进、麻醉研究', 5, 18],

  [55, 'Cs', '铯', '132.91', 'alkali', 6, 1, '固态', '[Xe] 6s¹', '原子钟、光电管、钻井液', 6, 1],
  [56, 'Ba', '钡', '137.33', 'alkaline', 6, 2, '固态', '[Xe] 6s²', '钡餐造影、钻井加重剂、烟花', 6, 2],

  [57, 'La', '镧', '138.91', 'lanthanide', 6, null, '固态', '[Xe] 5d¹ 6s²', '光学玻璃、催化剂、储氢合金', 9, 3],
  [58, 'Ce', '铈', '140.12', 'lanthanide', 6, null, '固态', '[Xe] 4f¹ 5d¹ 6s²', '抛光粉、汽车催化、打火石', 9, 4],
  [59, 'Pr', '镨', '140.91', 'lanthanide', 6, null, '固态', '[Xe] 4f³ 6s²', '永磁体、玻璃着色、光纤放大', 9, 5],
  [60, 'Nd', '钕', '144.24', 'lanthanide', 6, null, '固态', '[Xe] 4f⁴ 6s²', '强力永磁体、激光晶体、电机', 9, 6],
  [61, 'Pm', '钷', '[145]', 'lanthanide', 6, null, '固态', '[Xe] 4f⁵ 6s²', '夜光涂料、核电池、测厚仪', 9, 7],
  [62, 'Sm', '钐', '150.36', 'lanthanide', 6, null, '固态', '[Xe] 4f⁶ 6s²', '钐钴磁体、核控制棒、激光', 9, 8],
  [63, 'Eu', '铕', '151.96', 'lanthanide', 6, null, '固态', '[Xe] 4f⁷ 6s²', '红色荧光粉、防伪油墨、显示器', 9, 9],
  [64, 'Gd', '钆', '157.25', 'lanthanide', 6, null, '固态', '[Xe] 4f⁷ 5d¹ 6s²', '核磁造影剂、磁致冷、屏蔽材料', 9, 10],
  [65, 'Tb', '铽', '158.93', 'lanthanide', 6, null, '固态', '[Xe] 4f⁹ 6s²', '绿色荧光粉、磁致伸缩合金', 9, 11],
  [66, 'Dy', '镝', '162.50', 'lanthanide', 6, null, '固态', '[Xe] 4f¹⁰ 6s²', '耐热永磁体、核控制棒、激光器', 9, 12],
  [67, 'Ho', '钬', '164.93', 'lanthanide', 6, null, '固态', '[Xe] 4f¹¹ 6s²', '医用激光、磁体、光纤掺杂', 9, 13],
  [68, 'Er', '铒', '167.26', 'lanthanide', 6, null, '固态', '[Xe] 4f¹² 6s²', '光纤放大器、激光、玻璃着色', 9, 14],
  [69, 'Tm', '铥', '168.93', 'lanthanide', 6, null, '固态', '[Xe] 4f¹³ 6s²', '便携 X 射线源、激光材料', 9, 15],
  [70, 'Yb', '镱', '173.05', 'lanthanide', 6, null, '固态', '[Xe] 4f¹⁴ 6s²', '光纤激光、原子钟、应力传感', 9, 16],
  [71, 'Lu', '镥', '174.97', 'lanthanide', 6, null, '固态', '[Xe] 4f¹⁴ 5d¹ 6s²', 'PET 闪烁晶体、催化剂', 9, 17],

  [72, 'Hf', '铪', '178.49', 'transition', 6, 4, '固态', '[Xe] 4f¹⁴ 5d² 6s²', '核控制棒、芯片栅极、高温合金', 6, 4],
  [73, 'Ta', '钽', '180.95', 'transition', 6, 5, '固态', '[Xe] 4f¹⁴ 5d³ 6s²', '电容器、人工骨、耐蚀设备', 6, 5],
  [74, 'W', '钨', '183.84', 'transition', 6, 6, '固态', '[Xe] 4f¹⁴ 5d⁴ 6s²', '灯丝、硬质合金、电极', 6, 6],
  [75, 'Re', '铼', '186.21', 'transition', 6, 7, '固态', '[Xe] 4f¹⁴ 5d⁵ 6s²', '航空发动机叶片、石油催化', 6, 7],
  [76, 'Os', '锇', '190.23', 'transition', 6, 8, '固态', '[Xe] 4f¹⁴ 5d⁶ 6s²', '笔尖合金、电触点、催化', 6, 8],
  [77, 'Ir', '铱', '192.22', 'transition', 6, 9, '固态', '[Xe] 4f¹⁴ 5d⁷ 6s²', '坩埚、火花塞、催化电极', 6, 9],
  [78, 'Pt', '铂', '195.08', 'transition', 6, 10, '固态', '[Xe] 4f¹⁴ 5d⁹ 6s¹', '汽车催化、首饰、电极', 6, 10],
  [79, 'Au', '金', '196.97', 'transition', 6, 11, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', '首饰、电子接点、储备资产', 6, 11],
  [80, 'Hg', '汞', '200.59', 'transition', 6, 12, '液态', '[Xe] 4f¹⁴ 5d¹⁰ 6s²', '温度计、荧光灯、开关（已限用）', 6, 12],
  [81, 'Tl', '铊', '204.38', 'postTransition', 6, 13, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', '红外探测器、心肌显像（已限用）', 6, 13],
  [82, 'Pb', '铅', '207.2', 'postTransition', 6, 14, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', '铅酸电池、辐射屏蔽、焊料', 6, 14],
  [83, 'Bi', '铋', '208.98', 'postTransition', 6, 15, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', '胃药、低熔点合金、热电材料', 6, 15],
  [84, 'Po', '钋', '[209]', 'postTransition', 6, 16, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', '静电消除、中子源、科研', 6, 16],
  [85, 'At', '砹', '[210]', 'halogen', 6, 17, '固态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', '靶向α治疗研究，无工业用途', 6, 17],
  [86, 'Rn', '氡', '[222]', 'noble', 6, 18, '气态', '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', '放射性示踪、室内氡检测', 6, 18],

  [87, 'Fr', '钫', '[223]', 'alkali', 7, 1, '固态', '[Rn] 7s¹', '痕量存在，仅用于基础研究', 7, 1],
  [88, 'Ra', '镭', '[226]', 'alkaline', 7, 2, '固态', '[Rn] 7s²', '历史夜光涂料、放疗源、科研', 7, 2],

  [89, 'Ac', '锕', '[227]', 'actinide', 7, null, '固态', '[Rn] 6d¹ 7s²', '中子源、靶向治疗研究', 10, 3],
  [90, 'Th', '钍', '232.04', 'actinide', 7, null, '固态', '[Rn] 6d² 7s²', '核燃料增殖、镁合金、气灯纱罩', 10, 4],
  [91, 'Pa', '镤', '231.04', 'actinide', 7, null, '固态', '[Rn] 5f² 6d¹ 7s²', '地质定年，无工业用途', 10, 5],
  [92, 'U', '铀', '238.03', 'actinide', 7, null, '固态', '[Rn] 5f³ 6d¹ 7s²', '核电站燃料、贫铀装甲、定年', 10, 6],
  [93, 'Np', '镎', '[237]', 'actinide', 7, null, '人工合成', '[Rn] 5f⁴ 6d¹ 7s²', '中子探测、核废料研究', 10, 7],
  [94, 'Pu', '钚', '[244]', 'actinide', 7, null, '人工合成', '[Rn] 5f⁶ 7s²', '核燃料、航天核电池', 10, 8],
  [95, 'Am', '镅', '[243]', 'actinide', 7, null, '人工合成', '[Rn] 5f⁷ 7s²', '烟雾报警器、测厚仪', 10, 9],
  [96, 'Cm', '锔', '[247]', 'actinide', 7, null, '人工合成', '[Rn] 5f⁷ 6d¹ 7s²', '航天核电池、α 源、科研', 10, 10],
  [97, 'Bk', '锫', '[247]', 'actinide', 7, null, '人工合成', '[Rn] 5f⁹ 7s²', '合成更重元素的靶材', 10, 11],
  [98, 'Cf', '锎', '[251]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹⁰ 7s²', '中子源、探矿、启动反应堆', 10, 12],
  [99, 'Es', '锿', '[252]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹¹ 7s²', '仅用于基础科学研究', 10, 13],
  [100, 'Fm', '镄', '[257]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹² 7s²', '仅用于基础科学研究', 10, 14],
  [101, 'Md', '钔', '[258]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹³ 7s²', '仅用于基础科学研究', 10, 15],
  [102, 'No', '锘', '[259]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹⁴ 7s²', '仅用于基础科学研究', 10, 16],
  [103, 'Lr', '铹', '[266]', 'actinide', 7, null, '人工合成', '[Rn] 5f¹⁴ 7s² 7p¹', '仅用于基础科学研究', 10, 17],

  [104, 'Rf', '𬬻', '[267]', 'transition', 7, 4, '人工合成', '[Rn] 5f¹⁴ 6d² 7s²', '仅用于基础科学研究', 7, 4],
  [105, 'Db', '𬭊', '[268]', 'transition', 7, 5, '人工合成', '[Rn] 5f¹⁴ 6d³ 7s²', '仅用于基础科学研究', 7, 5],
  [106, 'Sg', '𬭳', '[269]', 'transition', 7, 6, '人工合成', '[Rn] 5f¹⁴ 6d⁴ 7s²', '仅用于基础科学研究', 7, 6],
  [107, 'Bh', '𬭛', '[270]', 'transition', 7, 7, '人工合成', '[Rn] 5f¹⁴ 6d⁵ 7s²', '仅用于基础科学研究', 7, 7],
  [108, 'Hs', '𬭶', '[269]', 'transition', 7, 8, '人工合成', '[Rn] 5f¹⁴ 6d⁶ 7s²', '仅用于基础科学研究', 7, 8],
  [109, 'Mt', '鿏', '[278]', 'transition', 7, 9, '人工合成', '[Rn] 5f¹⁴ 6d⁷ 7s²', '仅用于基础科学研究', 7, 9],
  [110, 'Ds', '𫟼', '[281]', 'transition', 7, 10, '人工合成', '[Rn] 5f¹⁴ 6d⁸ 7s²', '仅用于基础科学研究', 7, 10],
  [111, 'Rg', '𬬭', '[282]', 'transition', 7, 11, '人工合成', '[Rn] 5f¹⁴ 6d⁹ 7s²', '仅用于基础科学研究', 7, 11],
  [112, 'Cn', '鿔', '[285]', 'transition', 7, 12, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s²', '仅用于基础科学研究', 7, 12],
  [113, 'Nh', '鿭', '[286]', 'postTransition', 7, 13, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', '仅用于基础科学研究', 7, 13],
  [114, 'Fl', '𫓧', '[289]', 'postTransition', 7, 14, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', '仅用于基础科学研究', 7, 14],
  [115, 'Mc', '镆', '[290]', 'postTransition', 7, 15, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', '仅用于基础科学研究', 7, 15],
  [116, 'Lv', '𫟷', '[293]', 'postTransition', 7, 16, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', '仅用于基础科学研究', 7, 16],
  [117, 'Ts', '鿬', '[294]', 'halogen', 7, 17, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', '仅用于基础科学研究', 7, 17],
  [118, 'Og', '鿫', '[294]', 'noble', 7, 18, '人工合成', '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', '仅用于基础科学研究', 7, 18],
]

const ELEMENTS = ELEMENT_TUPLES.map((tuple) => ({
  atomicNumber: tuple[0],
  symbol: tuple[1],
  nameZh: tuple[2],
  atomicMass: tuple[3],
  category: tuple[4],
  period: tuple[5],
  group: tuple[6],
  state: tuple[7],
  electronConfig: tuple[8],
  usage: tuple[9],
  row: tuple[10],
  column: tuple[11],
}))

function gridRow(element) {
  return element.row <= 7 ? element.row : element.row - 1
}

function renderLegend() {
  const legend = document.getElementById('legend')
  legend.innerHTML = Object.entries(CATEGORY_META)
    .map(([key, meta]) => '<div class="legend-item" data-category="' + key + '">' + '<span class="legend-dot" style="--c:' + meta.color + '"></span>' + '<span>' + meta.label + '</span>' + '</div>')
    .join('')
}

function bindLegendHighlight() {
  document.querySelectorAll('.legend-item').forEach((item) => {
    item.addEventListener('mouseenter', () => {
      document.querySelectorAll('.cell').forEach((cell) => {
        const matched = cell.dataset.category === item.dataset.category
        cell.classList.toggle('matched', matched)
        cell.classList.toggle('dimmed', !matched)
      })
    })
    item.addEventListener('mouseleave', () => {
      document.querySelectorAll('.cell').forEach((cell) => cell.classList.remove('matched', 'dimmed'))
    })
  })
}

function renderTable() {
  const table = document.getElementById('table')
  let html = ''

  ELEMENTS.forEach((element) => {
    const meta = CATEGORY_META[element.category]
    const row = gridRow(element)
    const delay = (row - 1 + (element.column - 1)) * 16
    html +=
      '<button type="button" class="cell" data-number="' +
      element.atomicNumber +
      '" data-category="' +
      element.category +
      '" ' +
      'style="grid-column:' +
      element.column +
      ';grid-row:' +
      row +
      ';--c:' +
      meta.color +
      ';animation-delay:' +
      delay +
      'ms" ' +
      'aria-label="' +
      element.atomicNumber +
      ' ' +
      element.nameZh +
      ' ' +
      element.symbol +
      '">' +
      '<span class="cell-num">' +
      element.atomicNumber +
      '</span>' +
      '<span class="cell-sym">' +
      element.symbol +
      '</span>' +
      '<span class="cell-cn">' +
      element.nameZh +
      '</span>' +
      '</button>'
  })
  ;[
    { row: 6, range: '57-71', label: '镧系' },
    { row: 7, range: '89-103', label: '锕系' },
  ].forEach((item) => {
    html += '<div class="series" style="grid-column:3;grid-row:' + item.row + ';animation-delay:' + (item.row + 1) * 16 + 'ms">' + '<b>' + item.range + '</b><span>' + item.label + '</span></div>'
  })

  table.innerHTML = html
  table.querySelectorAll('.cell').forEach((el) => {
    el.addEventListener('click', () => onCellTap(Number(el.dataset.number), el))
  })
}

let lastFocused = null

function onCellTap(atomicNumber, cell) {
  cell.classList.remove('tapped')
  void cell.offsetWidth
  cell.classList.add('tapped')
  setTimeout(() => cell.classList.remove('tapped'), 340)

  document.querySelectorAll('.cell').forEach((el) => {
    el.classList.toggle('selected', Number(el.dataset.number) === atomicNumber)
  })
  lastFocused = cell
  showDetail(ELEMENTS.find((element) => element.atomicNumber === atomicNumber))
}

function showDetail(element) {
  if (!element) return
  const meta = CATEGORY_META[element.category]
  const panel = document.getElementById('detailPanel')

  panel.style.setProperty('--c', meta.color)
  document.getElementById('ghostNumber').textContent = element.atomicNumber
  document.getElementById('detailIndex').textContent = 'Element / ' + String(element.atomicNumber).padStart(3, '0')
  document.getElementById('detailBadgeSymbol').textContent = element.symbol
  document.getElementById('detailName').textContent = element.nameZh + ' ' + element.symbol
  document.getElementById('detailCategory').innerHTML = '<i></i>' + meta.label

  const detailRows = [
    { label: 'ATOMIC MASS', value: element.atomicMass },
    { label: 'PERIOD / GROUP', value: '第 ' + element.period + ' 周期 / ' + (element.group ? element.group + ' 族' : '镧系或锕系') },
    { label: 'STATE', value: element.state },
    { label: 'ELECTRONS', value: element.electronConfig },
  ]
  document.getElementById('detailRows').innerHTML = detailRows.map((item) => '<div class="prop"><dt>' + item.label + '</dt><dd>' + item.value + '</dd></div>').join('')
  document.getElementById('detailUsage').textContent = element.usage

  document.getElementById('popupMask').classList.add('open')
  panel.classList.remove('open')
  void panel.offsetWidth
  panel.classList.add('open')
  panel.setAttribute('aria-hidden', 'false')
}

function closeDetail() {
  document.getElementById('popupMask').classList.remove('open')
  const panel = document.getElementById('detailPanel')
  panel.classList.remove('open')
  panel.setAttribute('aria-hidden', 'true')
  document.querySelectorAll('.cell.selected').forEach((cell) => cell.classList.remove('selected'))
  if (lastFocused && lastFocused.focus) lastFocused.focus()
  lastFocused = null
}

document.getElementById('popupMask').addEventListener('click', closeDetail)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.getElementById('detailPanel').classList.contains('open')) closeDetail()
})

renderLegend()
renderTable()
bindLegendHighlight()
