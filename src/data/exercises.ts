import type { Exercise } from '../types'

export const exercises: Exercise[] = [
  // ===== 胸 =====
  {
    id: 'dumbbell-bench-press',
    name: '哑铃卧推',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'shoulders', role: 'assist' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '仰卧在平板凳上，双脚踏实地面',
      '肩胛骨收紧下沉，挺胸',
      '哑铃下落至胸部两侧，肘部约45°',
      '推起时呼气，顶峰收缩1秒',
      '控制离心2-3秒',
    ],
    commonMistakes: [
      '肘部打得太开（90°），增加肩关节压力',
      '哑铃互碰借力，减少胸肌刺激',
      '脚离地导致失去稳定性',
    ],
    alternatives: ['俯卧撑', '弹力带推胸', '杠铃卧推'],
    hasWeight: true,
  },
  {
    id: 'push-up',
    name: '俯卧撑',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'secondary' },
      { group: 'shoulders', role: 'assist' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '双手略宽于肩，身体成一条直线',
      '核心收紧，臀部不下沉也不抬高',
      '下落时胸部接近地面，肘部约45°',
      '推起时呼气，全程控制',
    ],
    commonMistakes: [
      '塌腰或撅臀，核心未收紧',
      '手肘打得太开',
      '半程动作，下落不够深',
    ],
    alternatives: ['跪姿俯卧撑', '上斜俯卧撑', '哑铃卧推'],
    hasWeight: false,
  },
  {
    id: 'incline-dumbbell-press',
    name: '上斜哑铃卧推',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'shoulders', role: 'secondary' },
      { group: 'arms', role: 'secondary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '凳角调至30-45°',
      '着重刺激上胸肌',
      '下落时哑铃在锁骨位置',
      '推起时感受上胸收缩',
    ],
    commonMistakes: ['角度太高变成肩推', '下落位置太靠近颈部'],
    alternatives: ['上斜杠铃卧推', '上斜俯卧撑', '低位龙门架夹胸'],
    hasWeight: true,
  },
  {
    id: 'chest-fly',
    name: '哑铃飞鸟',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'shoulders', role: 'secondary' },
      { group: 'arms', role: 'assist' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '仰卧，手臂微弯保持固定角度',
      '像抱大树一样打开双臂',
      '最低点感受胸肌拉伸',
      '夹胸时想象肘部在靠拢',
    ],
    commonMistakes: ['手臂伸得太直增加肘关节压力', '重量过大导致幅度减小'],
    alternatives: ['龙门架夹胸', '弹力带夹胸', '俯卧撑飞鸟'],
    hasWeight: true,
  },
  {
    id: 'cable-fly',
    name: '龙门架夹胸',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'shoulders', role: 'assist' },
      { group: 'arms', role: 'assist' },
    ],
    equipment: ['cable'],
    tips: [
      '滑轮调至与肩同高或略高',
      '手臂微弯，肘部固定角度',
      '向心收缩时双手在胸前汇合',
      '顶峰收缩1-2秒',
    ],
    commonMistakes: ['身体过度晃动借力', '滑轮高度不合适'],
    alternatives: ['弹力带夹胸', '哑铃飞鸟'],
    hasWeight: true,
  },
  {
    id: 'bench-press-barbell',
    name: '杠铃卧推',
    muscleGroups: [
      { group: 'chest', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'shoulders', role: 'secondary' },
    ],
    equipment: ['barbell'],
    tips: [
      '握距略宽于肩',
      '杠铃下落到下胸位置',
      '全程保持肩胛骨收紧',
      '推起时杠铃轨迹略呈弧形',
      '大重量时建议有人保护',
    ],
    commonMistakes: ['弹胸借力', '握距过宽或过窄', '肩胛骨未收紧'],
    alternatives: ['哑铃卧推', '史密斯机卧推'],
    hasWeight: true,
  },

  // ===== 背 =====
  {
    id: 'dumbbell-row',
    name: '哑铃划船',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'assist' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '单膝和同侧手支撑在凳上，背部平直',
      '哑铃沿身体一侧上拉到髋部',
      '顶峰收缩1秒，挤压背阔肌',
      '下落时控制，感受背部拉伸',
    ],
    commonMistakes: ['腰部旋转借力', '上拉幅度不够', '耸肩代偿'],
    alternatives: ['杠铃划船', '弹力带划船', 'TRX划船'],
    hasWeight: true,
  },
  {
    id: 'barbell-row',
    name: '杠铃划船',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['barbell'],
    tips: [
      '俯身45-60°，背部挺直',
      '杠铃沿大腿前侧拉到下腹部',
      '肘部贴近身体',
      '下落时完全伸展背部',
    ],
    commonMistakes: ['含胸驼背', '身体晃动借力', '握距不合适'],
    alternatives: ['哑铃划船', 'T杠划船', '坐姿绳索划船'],
    hasWeight: true,
  },
  {
    id: 'lat-pulldown',
    name: '高位下拉',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'shoulders', role: 'assist' },
    ],
    equipment: ['cable', 'machine'],
    tips: [
      '握距略宽于肩，掌心朝前',
      '下拉时身体微微后倾',
      '拉到锁骨/上胸位置',
      '顶峰收缩1秒，感受背阔肌发力',
    ],
    commonMistakes: ['身体过度后仰变成划船', '下拉幅度不够', '借力摆动'],
    alternatives: ['引体向上', '弹力带下拉', '直臂下拉'],
    hasWeight: true,
  },
  {
    id: 'pull-up',
    name: '引体向上',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '握距略宽于肩，掌心朝前',
      '身体保持稳定不晃动',
      '上拉到下巴超过单杠',
      '下落时控制离心3秒',
    ],
    commonMistakes: ['摆动身体借力', '半程动作', '下巴未过杠'],
    alternatives: ['弹力带辅助引体', '高位下拉', '澳式引体'],
    hasWeight: false,
  },
  {
    id: 'seated-cable-row',
    name: '坐姿绳索划船',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'assist' },
    ],
    equipment: ['cable', 'machine'],
    tips: [
      '双脚踩实，膝盖微弯',
      '拉到腹部位置，肘部贴近身体',
      '顶峰收缩时挤压背部',
      '前伸时控制，保持背部张力',
    ],
    commonMistakes: ['身体前后摆动过大', '耸肩', '手臂发力过多'],
    alternatives: ['哑铃划船', '杠铃划船', '弹力带划船'],
    hasWeight: true,
  },
  {
    id: 'deadlift',
    name: '硬拉',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'legs', role: 'secondary' },
      { group: 'core', role: 'primary' },
      { group: 'full_body', role: 'secondary' },
    ],
    equipment: ['barbell', 'dumbbell'],
    tips: [
      '双脚与髋同宽，杠铃在脚掌正上方',
      '下蹲至胫骨触杠，背部挺直',
      '拉起时杠铃贴近身体',
      '锁定站直时臀部收紧',
      '全程保持核心收紧',
    ],
    commonMistakes: ['含胸驼背极其危险', '杠铃远离身体', '过度伸展腰椎'],
    alternatives: ['哑铃硬拉', '六角杠硬拉', '壶铃摆荡'],
    hasWeight: true,
  },

  // ===== 腿 =====
  {
    id: 'squat',
    name: '深蹲',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
      { group: 'back', role: 'assist' },
    ],
    equipment: ['bodyweight', 'dumbbell', 'barbell'],
    tips: [
      '双脚与肩同宽或略宽，脚尖微朝外',
      '下蹲时臀部向后坐，像坐椅子',
      '膝盖与脚尖方向一致',
      '下蹲至大腿与地面平行或更低',
      '起身时驱动臀部向前',
    ],
    commonMistakes: ['膝盖内扣', '脚跟离地', '含胸弯腰', '下蹲深度不够'],
    alternatives: ['高脚杯深蹲', '保加利亚分腿蹲', '腿举'],
    hasWeight: true,
  },
  {
    id: 'lunge',
    name: '弓步蹲',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight', 'dumbbell'],
    tips: [
      '前脚掌踏实，后脚脚尖着地',
      '下蹲至前后膝均约90°',
      '前膝不超过脚尖',
      '身体直立，核心收紧',
      '通过前脚脚跟发力起身',
    ],
    commonMistakes: ['前膝过度超过脚尖', '身体前倾', '步幅过小'],
    alternatives: ['保加利亚分腿蹲', '登阶', '倒蹬'],
    hasWeight: true,
  },
  {
    id: 'romanian-deadlift',
    name: '罗马尼亚硬拉',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'back', role: 'secondary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['dumbbell', 'barbell'],
    tips: [
      '膝盖微弯，保持固定角度',
      '臀部向后推，杠铃沿腿前侧下放',
      '下放到感受到腘绳肌拉伸',
      '起身时臀部向前推，收紧臀肌',
    ],
    commonMistakes: ['膝盖弯曲过多变成深蹲', '弓背', '下放过度失去张力'],
    alternatives: ['单腿罗马尼亚硬拉', '臀推', '腿弯举'],
    hasWeight: true,
  },
  {
    id: 'bulgarian-split-squat',
    name: '保加利亚分腿蹲',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight', 'dumbbell'],
    tips: [
      '后脚放于凳上，脚背着凳',
      '前脚在身体前方足够远',
      '下蹲至前大腿与地面平行',
      '身体保持直立',
    ],
    commonMistakes: ['前脚离凳子太近', '身体前倾', '膝盖内扣'],
    alternatives: ['弓步蹲', '登阶', '单腿深蹲'],
    hasWeight: true,
  },
  {
    id: 'goblet-squat',
    name: '高脚杯深蹲',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
      { group: 'arms', role: 'assist' },
    ],
    equipment: ['dumbbell', 'kettlebell'],
    tips: [
      '双手托住哑铃一端在胸前',
      '肘部在膝盖内侧',
      '下蹲时肘部触碰膝盖内侧',
      '保持胸部打开',
    ],
    commonMistakes: ['含胸', '下蹲深度不够', '脚跟抬起'],
    alternatives: ['深蹲', '腿举', '哑铃深蹲'],
    hasWeight: true,
  },
  {
    id: 'leg-press',
    name: '腿举',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
    ],
    equipment: ['machine'],
    tips: [
      '脚放在踏板上与肩同宽',
      '下放到膝盖约90°',
      '推起时不要完全锁死膝盖',
      '全程控制，不要借力弹起',
    ],
    commonMistakes: ['膝盖锁死', '下放太深导致臀部离座', '脚位不正确'],
    alternatives: ['深蹲', '高脚杯深蹲'],
    hasWeight: true,
  },
  {
    id: 'calf-raise',
    name: '提踵',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
    ],
    equipment: ['bodyweight', 'dumbbell', 'machine'],
    tips: [
      '前脚掌踩在台阶边缘',
      '下落至最低点感受拉伸',
      '踮起到最高点顶峰收缩',
      '慢下快上',
    ],
    commonMistakes: ['动作太快', '幅度不够', '膝盖弯曲借力'],
    alternatives: ['坐姿提踵', '单腿提踵'],
    hasWeight: true,
  },
  {
    id: 'hip-thrust',
    name: '臀推',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight', 'barbell', 'dumbbell'],
    tips: [
      '上背靠在凳边，杠铃放在髋部',
      '下巴收起，眼睛看前方',
      '推起至身体成一条直线',
      '顶峰收缩臀肌2秒',
      '下落控制3秒',
    ],
    commonMistakes: ['过度伸展腰椎', '头部过度后仰', '脚位不对'],
    alternatives: ['臀桥', '罗马尼亚硬拉', '弹力带臀推'],
    hasWeight: true,
  },

  // ===== 肩 =====
  {
    id: 'seated-dumbbell-press',
    name: '坐姿哑铃推举',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'arms', role: 'secondary' },
      { group: 'core', role: 'assist' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '坐在直角凳上，背部贴实靠垫',
      '哑铃在肩部高度，掌心朝前',
      '推起时哑铃在头顶汇合',
      '核心收紧，腰部不过度反弓',
    ],
    commonMistakes: ['腰部过度反弓', '哑铃在头顶互碰', '推起不完全'],
    alternatives: ['站姿推举', '阿诺德推举', '杠铃推举'],
    hasWeight: true,
  },
  {
    id: 'lateral-raise',
    name: '侧平举',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'arms', role: 'assist' },
    ],
    equipment: ['dumbbell', 'band'],
    tips: [
      '手臂微弯保持固定角度',
      '从身体两侧平举至与肩同高',
      '小指侧略高于拇指侧（像倒水壶）',
      '顶峰停顿1秒，控制下落',
      '轻重量，多次数，感受中束发力',
    ],
    commonMistakes: ['重量过大导致借力摆动', '耸肩用斜方代偿', '手臂打直'],
    alternatives: ['弹力带侧平举', '龙门架侧平举'],
    hasWeight: true,
  },
  {
    id: 'front-raise',
    name: '前平举',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'arms', role: 'assist' },
    ],
    equipment: ['dumbbell', 'barbell'],
    tips: [
      '身体直立稳定不晃动',
      '手臂微弯，举到与肩同高或略高',
      '交替或同时都可以',
      '控制下落，不要自由落体',
    ],
    commonMistakes: ['借力摆动', '举得太高超过头顶', '动作太快'],
    alternatives: ['杠铃片前平举', '弹力带前平举'],
    hasWeight: true,
  },
  {
    id: 'rear-delt-fly',
    name: '俯身飞鸟',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'back', role: 'secondary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '俯身至背部接近水平',
      '手臂微弯，向两侧平举',
      '顶峰收缩后束，停顿1秒',
      '想象用肘部来带动',
      '轻重量为主',
    ],
    commonMistakes: ['含胸', '重量过大借力', '动作幅度太小'],
    alternatives: ['龙门架面拉', '弹力带面拉', '反向蝴蝶机'],
    hasWeight: true,
  },
  {
    id: 'face-pull',
    name: '面拉',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'back', role: 'secondary' },
    ],
    equipment: ['cable', 'band'],
    tips: [
      '将绳索/弹力带调至面部高度',
      '拉到面部两侧，手肘打开',
      '顶峰收缩时感受后束和上背',
      '对肩部健康非常有益的动作',
    ],
    commonMistakes: ['重量太大导致借力', '拉到胸前而非面部', '身体晃动'],
    alternatives: ['俯身飞鸟', '弹力带面拉'],
    hasWeight: true,
  },

  // ===== 臂 =====
  {
    id: 'bicep-curl',
    name: '哑铃弯举',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '上臂贴紧身体两侧，固定不动',
      '弯举时旋转手腕（旋后）',
      '顶峰收缩肱二头肌1秒',
      '离心控制3秒下放',
      '身体不晃动借力',
    ],
    commonMistakes: ['身体摆动借力', '上臂前后移动', '下放过快'],
    alternatives: ['杠铃弯举', '弹力带弯举', '锤式弯举'],
    hasWeight: true,
  },
  {
    id: 'hammer-curl',
    name: '锤式弯举',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '掌心相对（锤式握法）',
      '上臂固定，只动前臂',
      '侧重肱肌和肱桡肌',
      '控制节奏，慢放',
    ],
    commonMistakes: ['身体晃动', '上臂未固定'],
    alternatives: ['绳索锤式弯举', '哑铃弯举'],
    hasWeight: true,
  },
  {
    id: 'tricep-extension',
    name: '哑铃颈后臂屈伸',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '坐姿或站姿，双手托哑铃置于头后',
      '上臂贴近耳朵，保持固定',
      '伸展至手臂伸直（不锁死）',
      '控制下放，感受三头肌拉伸',
    ],
    commonMistakes: ['上臂移动幅度过大', '肘关节锁死'],
    alternatives: ['绳索下压', '窄距俯卧撑', '双杠臂屈伸'],
    hasWeight: true,
  },
  {
    id: 'tricep-pushdown',
    name: '绳索下压',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
    ],
    equipment: ['cable'],
    tips: [
      '上臂贴紧身体两侧',
      '下压到手臂伸直，顶峰收缩',
      '回程时控制，上臂保持不动',
      '身体微微前倾',
    ],
    commonMistakes: ['上臂前后移动', '借力身体重量下压'],
    alternatives: ['弹力带下压', '哑铃颈后臂屈伸', '窄距俯卧撑'],
    hasWeight: true,
  },
  {
    id: 'diamond-push-up',
    name: '钻石俯卧撑',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
      { group: 'chest', role: 'secondary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '双手拇指和食指相触形成钻石形',
      '身体成一条直线',
      '下落时肘部贴近身体',
      '侧重肱三头肌刺激',
    ],
    commonMistakes: ['手位不正确', '塌腰', '半程动作'],
    alternatives: ['窄距俯卧撑', '双杠臂屈伸', '凳上臂屈伸'],
    hasWeight: false,
  },
  {
    id: 'concentration-curl',
    name: '集中弯举',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '坐在凳上，上臂靠在同侧大腿内侧',
      '弯举到肩膀，顶峰收缩2秒',
      '离心控制，感受二头肌拉伸',
      '这是孤立二头肌的最佳动作之一',
    ],
    commonMistakes: ['上臂脱离大腿', '借力摆动'],
    alternatives: ['哑铃弯举', '牧师凳弯举'],
    hasWeight: true,
  },
  {
    id: 'bench-dips',
    name: '凳上臂屈伸',
    muscleGroups: [
      { group: 'arms', role: 'primary' },
      { group: 'shoulders', role: 'secondary' },
      { group: 'chest', role: 'assist' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '双手放在身后凳子上，手指朝前',
      '臀部贴近凳子边缘',
      '下放至肘部约90°',
      '三头肌发力推起',
    ],
    commonMistakes: ['下放太深伤肩', '离凳子太远', '耸肩'],
    alternatives: ['双杠臂屈伸', '窄距俯卧撑', '绳索下压'],
    hasWeight: false,
  },

  // ===== 核心 =====
  {
    id: 'plank',
    name: '平板支撑',
    muscleGroups: [
      { group: 'core', role: 'primary' },
      { group: 'shoulders', role: 'secondary' },
      { group: 'back', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '前臂撑地，肘在肩正下方',
      '身体成一条直线',
      '收紧腹部和臀部',
      '保持自然呼吸，不要憋气',
      '从30秒开始逐渐增加',
    ],
    commonMistakes: ['塌腰或撅臀', '抬头或低头', '憋气'],
    alternatives: ['侧平板', '死虫式', '鸟狗式'],
    hasWeight: false,
  },
  {
    id: 'crunch',
    name: '卷腹',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '仰卧屈膝，脚掌踩地',
      '下巴微收，眼睛看天花板',
      '用腹肌发力卷起上背部',
      '腰部始终贴地',
      '慢上慢下，控制节奏',
    ],
    commonMistakes: ['用手抱头拉脖子', '腰部离地', '动作太快借力'],
    alternatives: ['反向卷腹', '死虫式', '仰卧抬腿'],
    hasWeight: false,
  },
  {
    id: 'leg-raise',
    name: '仰卧抬腿',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '仰卧，双手放在臀部下方或身体两侧',
      '双腿伸直或微弯',
      '抬起到约90°再缓慢下落',
      '腰部始终贴地',
      '下落时不要让脚触地',
    ],
    commonMistakes: ['腰部拱起离地', '下落太快', '摆腿借力'],
    alternatives: ['悬垂举腿', '反向卷腹', '剪刀腿'],
    hasWeight: false,
  },
  {
    id: 'russian-twist',
    name: '俄罗斯转体',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['bodyweight', 'dumbbell'],
    tips: [
      '坐姿，身体后仰约45°',
      '双脚抬起离开地面',
      '双手在身体前方左右旋转',
      '保持身体稳定，只转动躯干',
    ],
    commonMistakes: ['身体晃动过大', '只动手不动躯干', '含胸驼背'],
    alternatives: ['药球转体', '自行车卷腹', '侧平板'],
    hasWeight: false,
  },
  {
    id: 'dead-bug',
    name: '死虫式',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '仰卧，四肢朝天',
      '腰部始终贴地',
      '对侧手脚同时缓慢下放',
      '回到起始位置后换另一侧',
      '全程保持核心收紧',
    ],
    commonMistakes: ['腰部拱起离地', '动作太快', '憋气'],
    alternatives: ['鸟狗式', '卷腹', '平板支撑'],
    hasWeight: false,
  },
  {
    id: 'mountain-climber',
    name: '登山者',
    muscleGroups: [
      { group: 'core', role: 'primary' },
      { group: 'legs', role: 'secondary' },
      { group: 'shoulders', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '俯卧撑起始姿势',
      '交替将膝盖拉向胸部',
      '保持核心收紧，臀部不过高',
      '可以控制节奏或快速进行',
    ],
    commonMistakes: ['臀部抬太高', '核心未收紧', '动作不协调'],
    alternatives: ['高抬腿', '波比跳', '平板支撑'],
    hasWeight: false,
  },
  {
    id: 'bicycle-crunch',
    name: '自行车卷腹',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '仰卧，双手轻放头侧（不抱头）',
      '对侧肘触对侧膝',
      '另一条腿伸直悬空',
      '缓慢有控制地交替',
    ],
    commonMistakes: ['用手拉头', '速度太快无控制', '腰部离地'],
    alternatives: ['卷腹', '俄罗斯转体', '仰卧抬腿'],
    hasWeight: false,
  },
  {
    id: 'side-plank',
    name: '侧平板支撑',
    muscleGroups: [
      { group: 'core', role: 'primary' },
      { group: 'shoulders', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '单侧前臂撑地，身体成一条直线',
      '另一只手可以叉腰或指向天花板',
      '保持髋部不塌陷',
      '从20-30秒开始',
    ],
    commonMistakes: ['髋部下垂', '身体旋转', '憋气'],
    alternatives: ['平板支撑', '俄罗斯转体'],
    hasWeight: false,
  },

  // ===== 全身 =====
  {
    id: 'burpee',
    name: '波比跳',
    muscleGroups: [
      { group: 'full_body', role: 'primary' },
      { group: 'core', role: 'secondary' },
      { group: 'legs', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '从站立开始，下蹲手触地',
      '双腿跳回至俯卧撑位',
      '可加做俯卧撑再跳回',
      '最后向上跳起，双手过头',
      '控制呼吸节奏',
    ],
    commonMistakes: ['俯卧撑位时塌腰', '跳起高度不够', '呼吸节奏乱'],
    alternatives: ['半波比（不跳）', '登山者', '开合跳'],
    hasWeight: false,
  },
  {
    id: 'kettlebell-swing',
    name: '壶铃摆荡',
    muscleGroups: [
      { group: 'full_body', role: 'primary' },
      { group: 'legs', role: 'secondary' },
      { group: 'back', role: 'secondary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['kettlebell'],
    tips: [
      '双脚略宽于肩，壶铃在前方地面',
      '髋部铰链动作，不是深蹲',
      '用力顶髋将壶铃摆到胸前高度',
      '下落时壶铃自然回落',
      '全程保持核心收紧',
    ],
    commonMistakes: ['用肩臂发力而非髋部', '深蹲而非髋铰链', '弓背'],
    alternatives: ['哑铃摆荡', '壶铃高翻', '硬拉'],
    hasWeight: true,
  },
  {
    id: 'dumbbell-thruster',
    name: '哑铃火箭推',
    muscleGroups: [
      { group: 'full_body', role: 'primary' },
      { group: 'legs', role: 'secondary' },
      { group: 'shoulders', role: 'secondary' },
    ],
    equipment: ['dumbbell'],
    tips: [
      '哑铃置于肩部高度',
      '下蹲至大腿平行地面',
      '起身时顺势将哑铃推过头顶',
      '下落时控制，一气呵成',
    ],
    commonMistakes: ['推举和站立不同步', '含胸', '重量过大'],
    alternatives: ['杠铃火箭推', '深蹲+推举组合'],
    hasWeight: true,
  },
  {
    id: 'jumping-jack',
    name: '开合跳',
    muscleGroups: [
      { group: 'full_body', role: 'primary' },
      { group: 'legs', role: 'secondary' },
    ],
    equipment: ['bodyweight'],
    tips: [
      '站立，双脚并拢，双手放体侧',
      '跳起同时双脚打开、双手在头顶合拢',
      '跳回原位',
      '保持节奏，适合热身和有氧',
    ],
    commonMistakes: ['动作幅度不够', '呼吸没有节奏'],
    alternatives: ['高抬腿', '跳绳', '登山者'],
    hasWeight: false,
  },

  // ===== 弹力带专属 =====
  {
    id: 'band-pull-apart',
    name: '弹力带拉开',
    muscleGroups: [
      { group: 'shoulders', role: 'primary' },
      { group: 'back', role: 'secondary' },
    ],
    equipment: ['band'],
    tips: [
      '双手握住弹力带，手臂前伸',
      '保持手臂伸直，向两侧拉开',
      '顶峰收缩后束和上背',
      '适合热身和肩部健康',
    ],
    commonMistakes: ['手臂弯曲', '耸肩', '弹力带阻力太大导致幅度不够'],
    alternatives: ['面拉', '俯身飞鸟'],
    hasWeight: false,
  },
  {
    id: 'band-row',
    name: '弹力带划船',
    muscleGroups: [
      { group: 'back', role: 'primary' },
      { group: 'arms', role: 'secondary' },
    ],
    equipment: ['band'],
    tips: [
      '将弹力带固定在低处或踩在脚下',
      '俯身或坐姿，背部挺直',
      '拉到腹部位置，肘部贴近身体',
      '顶峰收缩1秒',
    ],
    commonMistakes: ['含胸', '弹力带固定不稳'],
    alternatives: ['哑铃划船', 'TRX划船'],
    hasWeight: false,
  },
  {
    id: 'band-squat',
    name: '弹力带深蹲',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['band'],
    tips: [
      '弹力带踩在脚下，双手握住',
      '下蹲时弹力带提供额外阻力',
      '起身时对抗弹力带拉力',
    ],
    commonMistakes: ['弹力带放置不稳', '动作变形'],
    alternatives: ['自重深蹲', '高脚杯深蹲'],
    hasWeight: false,
  },

  // ===== 补充动作 =====
  {
    id: 'step-up',
    name: '登阶',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight', 'dumbbell'],
    tips: [
      '找一个稳固的台阶或凳子，约膝盖高度',
      '单脚登上，通过脚跟发力站起',
      '控制下落，不要跳下来',
      '双腿交替进行',
    ],
    commonMistakes: ['用脚尖发力而非脚跟', '台阶太高或太低', '身体前倾'],
    alternatives: ['保加利亚分腿蹲', '弓步蹲', '深蹲'],
    hasWeight: true,
  },
  {
    id: 'glute-bridge',
    name: '臀桥',
    muscleGroups: [
      { group: 'legs', role: 'primary' },
      { group: 'core', role: 'secondary' },
    ],
    equipment: ['bodyweight', 'dumbbell', 'barbell'],
    tips: [
      '仰卧屈膝，脚掌踩地',
      '臀部发力向上推起',
      '顶峰收缩臀肌2秒',
      '下落时控制',
    ],
    commonMistakes: ['用腰发力而非臀部', '幅度不够', '脖子用力'],
    alternatives: ['臀推', '单腿臀桥'],
    hasWeight: true,
  },
  {
    id: 'paloff-press',
    name: '帕洛夫推举',
    muscleGroups: [
      { group: 'core', role: 'primary' },
    ],
    equipment: ['cable', 'band'],
    tips: [
      '侧对龙门架/弹力带固定点',
      '双手在胸前将绳索推出',
      '抵抗旋转力，保持身体稳定',
      '优秀的抗旋转核心训练',
    ],
    commonMistakes: ['身体被绳索拉回去', '手臂伸太快'],
    alternatives: ['平板支撑', '死虫式'],
    hasWeight: true,
  },
]

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find(e => e.id === id)
}

export function filterExercises(
  muscleGroup: string,
  equipment: string,
  search: string
): Exercise[] {
  return exercises.filter(e => {
    if (muscleGroup !== 'all' && !e.muscleGroups.some(m => m.group === muscleGroup)) return false
    if (equipment !== 'all' && !e.equipment.includes(equipment as any)) return false
    if (search && !e.name.includes(search)) return false
    return true
  })
}

export function getExercisesByMuscleAndEquipment(
  muscleGroup: string,
  availableEquipment: string[]
): Exercise[] {
  return exercises.filter(e => {
    const matchesMuscle = muscleGroup === 'all' ||
      e.muscleGroups.some(m => m.group === muscleGroup)
    const matchesEquip = e.equipment.some(eq => availableEquipment.includes(eq))
    return matchesMuscle && matchesEquip
  })
}
