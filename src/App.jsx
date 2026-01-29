import React, { useState } from 'react';
import { 
  Users, 
  RotateCw, 
  MessageSquare, 
  Plus, 
  X, 
  ChevronLeft, 
  Flame,
  Dices
} from 'lucide-react';

// --- 游戏数据 (每个扩充至 50 条) ---
const TRUTHS = [
  "在座的人中，你觉得谁最有魅力？", "你收到的最奇葩的告白是什么？", "如果可以和一个在座的人互换一天人生，你选谁？", "你上一次哭是因为什么？", "分享一个你从未告诉过任何人的小秘密。",
  "你最长的初恋持续了多久？", "你觉得在座谁最可能是个渣男/渣女？", "如果你现在变成隐形人，你最想做的一件事是什么？", "你曾经在喝醉后做过最丢脸的事是什么？", "你最讨厌在座的哪一位？（必须选一个）",
  "如果你中了一千万，你会分给在座谁一份？", "你最不能忍受另一半的什么行为？", "你手机里最后一条通话记录是谁？", "你上一次接吻是在什么时候？", "你觉得自己身上哪个部位最有吸引力？",
  "你是否曾经对朋友的另一半有过好感？", "你最近一次说谎是为了什么？", "如果你明天就会消失，你今天最想对谁告白？", "你觉得自己最大的缺点是什么？", "你收过最让你失望的礼物是什么？",
  "在座谁最符合你择偶的标准？", "你最想删掉的一段人生经历是什么？", "你是否在洗澡的时候偷偷尿尿？", "你觉得自己几岁的时候最漂亮/帅？", "你曾经为了逃避社交编过什么借口？",
  "你收到的最让你感动的微信信息是什么？", "如果你必须要带在座一个人去荒岛，你会选谁？", "你觉得在座谁的衣品最差？", "你最尴尬的一次约会经历是怎样的？", "你是否曾经偷偷翻看别人的手机？",
  "你现在最想拥抱在座的哪一位？", "你人生中最自卑的时刻是什么？", "你觉得你最像哪一种动物？", "你曾经暗恋过最离谱的人是谁？", "你是否有过被拒绝的经历？请详细描述。",
  "你最想改变自己身体的哪个部分？", "你觉得金钱和爱情哪个更重要？", "你是否有过网恋经历？", "你最害怕失去什么？", "你觉得自己是个容易相处的人吗？",
  "你对在座某位的第一印象是什么？（点名）", "你曾经在公共场合做过最不文明的事是什么？", "你相信一见钟情吗？", "你曾有过因为别人太帅/太美而不敢说话的经历吗？", "你最想挑战的一项运动是什么？",
  "你理想中的求婚/被求婚场景是怎样的？", "你觉得异性之间有纯友谊吗？", "你收到过最奇怪的赞美是什么？", "如果你能预知未来，你最想知道什么？", "你上一次心跳加速是因为谁？"
];

const DARES = [
  "模仿一个在座的人，直到有人猜出是谁。", "给微信列表第五个人发‘我饿了’。", "在接下来的两轮里，每次说话前都要先学一声猫叫。", "让右边的人在你脸上画一个图案。", "喝掉半杯大家调制的混合饮料。",
  "深情地向一把椅子告白一分钟。", "在朋友圈发一张自己的搞怪丑照，不许删。", "模仿一段你最熟悉的广告词，要带有感情。", "给你的前任或者暗恋对象打个电话，接通后说‘祝你早日发财’并挂掉。", "选一个人，和他/她对视30秒不许笑。",
  "做10个俯卧撑或深蹲，并边做边喊‘我最棒！’。", "在接下来的十分钟内，所有人问你问题你都必须回答‘没毛病’。", "闻一下左边人的鞋子，并评价它的‘芬芳’。", "表演一下你喝醉后的真实样子。", "用屁股写出‘我爱喝酒’四个字。",
  "让在座的一位异性帮你扎一个可爱的辫子（如果没有长发就想办法）。", "选一个人，在他/她耳边说一句你觉得最肉麻的话。", "把手机里的最后一张照片展示给大家看。", "把你的袜子脱下来，套在手上直到下一轮结束。", "原地旋转5圈后，走直线走过5米。",
  "给在座的人每人起一个搞笑的外号。", "蒙住眼睛，凭触觉猜出眼前的人是谁。", "让大家在你的社交软件动态里随机回复一条评论。", "表演一个你认为最性感的动作。", "给你的妈妈发一条信息说‘我想你了’，然后把回复读出来。",
  "用脚趾头夹住一支笔在纸上写出你的名字。", "让别人喂你喝一口酒。", "模仿一种动物的叫声和形态。", "背起在座最重的人绕场一周。", "对着镜子大声夸奖自己三分钟，不许重样。",
  "用舌头舔到自己的鼻尖（如果做不到就表演一个绝活）。", "给一个在座的人做一个全身按摩（限时1分钟）。", "闭眼摸索，直到摸到一个人的额头。", "表演一个‘胸口碎大石’的无实物表演。", "选一个在座的人，抱着他/她深蹲3次。",
  "用方言朗读一段绕口令。", "模仿一个你最讨厌的明星。", "给你的好友发：‘我想告诉你一个秘密...’然后关机五分钟。", "把你的微信名改成‘我是大笨蛋’，保持到聚会结束。", "在座的人选一个地方，你必须亲吻那个地方（可以是手、脸颊、甚至桌面）。",
  "假装自己在拍洗发水广告，展示你的‘秀发’。", "跳一段肚皮舞，动作要夸张。", "让在座的人把你公主抱起来。", "对着一张纸巾跳一分钟的交谊舞。", "选一个人，和他/她一起喝交杯酒。",
  "模仿一个婴儿哭闹的过程。", "大声喊出‘我是派对之王！’三次。", "蒙住眼睛，由大家引导你吃下一样东西。", "把你的发型搞乱，保持一轮。", "模仿一个在座的人最显著的小动作。"
];

const NEVER_HAVE_I_EVER = [
  "我从来没有在洗澡时唱歌。", "我从来没有过网恋。", "我从来没有删过朋友圈。", "我从来没有为了不去上班/上课而装病。", "我从来没有被别人告白过。",
  "我从来没有在电影院睡着过。", "我从来没有在公共场合认错人并打招呼。", "我从来没有偷偷翻过前任的社交媒体。", "我从来没有在半夜吃过一整桶冰淇淋。", "我从来没有在考试时作弊。",
  "我从来没有一个人去吃过火锅。", "我从来没有弄丢过手机。", "我从来没有在喝醉后乱发短信。", "我从来没有刷过短视频超过5个小时不停。", "我从来没有因为看电影哭过。",
  "我从来没有在面试时迟到过。", "我从来没有因为打游戏通宵过。", "我从来没有在厕所里玩手机超过半小时。", "我从来没有因为别人太好看了而不敢直视。", "我从来没有在餐厅吃饭没带钱过。",
  "我从来没有买过最后悔的昂贵衣服。", "我从来没有在睡觉时磨牙或说梦话。", "我从来没有被警察查过身份证。", "我从来没有在路上捡到过钱并私吞（哪怕是1块钱）。", "我从来没有在朋友家过夜过。",
  "我从来没有剪过让自己想哭的发型。", "我从来没有因为迟到被罚过款。", "我从来没有在社交媒体上发过装X的照片。", "我从来没有过一天刷5遍牙。", "我从来没有在KTV抢过别人的麦克风。",
  "我从来没有在地铁上坐过站。", "我从来没有在公共场合放过响屁。", "我从来没有因为害怕看恐怖片而开着灯睡觉。", "我从来没有尝试过极端运动（如蹦极、潜水）。", "我从来没有在冬天舔过铁杆。",
  "我从来没有因为想吃东西而在半夜下楼。", "我从来没有在雨中奔跑过（为了浪漫）。", "我从来没有在工作中偷懒被发现过。", "我从来没有因为一个人的声音而喜欢上对方。", "我从来没有在喝酒时耍过赖。",
  "我从来没有在买东西时讲过价。", "我从来没有给陌生人送过花。", "我从来没有在手机通讯录里存过‘爸爸’以外的人叫爸爸。", "我从来没有在过生日时大哭过。", "我从来没有在洗澡时思考过人生哲学。",
  "我从来没有因为一首歌而想起一个人。", "我从来没有在飞机上睡得流口水。", "我从来没有为了省钱而走过超过3公里的路。", "我从来没有在大家面前表演过节目（除了今天）。", "我从来没有怀疑过自己是捡来的。"
];

const WHEEL_OPTIONS = [
  "喝半杯", "喝一杯", "找人代喝", "指定一人喝", "左边喝", "右边喝", "免死金牌", "大家一起喝",
  "真心话一题", "大冒险一题", "喝一小口", "喝掉整瓶（慎重）", "下轮加倍", "左边两杯", "右边两杯", "给全场倒酒",
  "跳过此轮", "指定一位异性喝", "指定一位同性喝", "跟左边玩剪刀石头布，输的人喝", "跟右边比大小，小的喝", "闭眼喝半杯", "用奇怪的姿势喝", "喝一口再说个笑话",
  "全场最晚举手的人喝", "全场最高的人喝", "全场最矮的人喝", "手机电量最少的人喝", "衣服颜色最深的人喝", "最晚到场的人喝", "本轮裁判指定谁喝", "喝水（清肠胃）",
  "表演一个绝活免喝", "分享一个八卦免喝", "喝交杯酒（找人）", "用吸管喝完一杯", "换个座位再喝", "这一轮你说了算", "选一个人对视，先眨眼的人喝", "自拍一张黑照发群里免喝",
  "做一个俯卧撑喝一口", "原地转三圈再喝", "在座谁单身谁喝", "在座谁有对象谁喝", "最近发过朋友圈的喝", "没发过朋友圈的喝", "今天穿白鞋的喝", "今天穿黑鞋的喝",
  "大家一起喊‘干杯’喝", "你自己决定喝不喝"
];

export default function App() {
  // 核心状态管理
  const [view, setView] = useState('home'); // home, players, truth-dare, result, never, wheel
  const [players, setPlayers] = useState(['小明', '阿强', '露西', '小美']);
  const [newPlayer, setNewPlayer] = useState('');
  const [currentPlayer, setCurrentPlayer] = useState('');
  const [content, setContent] = useState('');
  const [currentMode, setCurrentMode] = useState(''); // 记录当前是真心话还是大冒险
  const [spinning, setSpinning] = useState(false);

  // --- 逻辑函数 ---
  const addPlayer = () => {
    if (newPlayer.trim()) {
      setPlayers([...players, newPlayer.trim()]);
      setNewPlayer('');
    }
  };

  const removePlayer = (index) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const startTruthDare = (type) => {
    if (players.length === 0) return;
    setCurrentMode(type); // 记录模式
    const randomP = players[Math.floor(Math.random() * players.length)];
    const list = type === 'truth' ? TRUTHS : DARES;
    const randomC = list[Math.floor(Math.random() * list.length)];
    setCurrentPlayer(randomP);
    setContent(randomC);
    setView('result');
  };

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setTimeout(() => {
      const option = WHEEL_OPTIONS[Math.floor(Math.random() * WHEEL_OPTIONS.length)];
      setContent(option);
      setSpinning(false);
    }, 1000);
  };

  // --- 渲染逻辑 ---
  return (
    <div className="w-full h-screen max-w-md mx-auto bg-[#0a0a0c] font-sans overflow-hidden relative text-white">
      {/* 背景装饰光晕 */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 h-full">
        
        {/* 首页 */}
        {view === 'home' && (
          <div className="flex flex-col items-center justify-center space-y-6 h-full p-6 text-white">
            <div className="text-center mb-8">
              <h1 className="text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                PARTY MASTER
              </h1>
              <p className="text-gray-400 mt-2 tracking-widest uppercase text-xs font-bold">聚会破冰神器</p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              <button onClick={() => setView('players')} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                <Users className="w-8 h-8 mb-2 text-blue-400" />
                <span className="font-bold">管理玩家</span>
              </button>
              <button onClick={() => setView('truth-dare')} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                <Flame className="w-8 h-8 mb-2 text-orange-500" />
                <span className="font-bold">真心话冒险</span>
              </button>
              <button onClick={() => { setView('never'); setContent(NEVER_HAVE_I_EVER[Math.floor(Math.random() * NEVER_HAVE_I_EVER.length)]); }} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                <MessageSquare className="w-8 h-8 mb-2 text-green-400" />
                <span className="font-bold">我有你没有</span>
              </button>
              <button onClick={() => { setView('wheel'); setContent('点击按钮'); }} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all">
                <RotateCw className="w-8 h-8 mb-2 text-purple-400" />
                <span className="font-bold">幸运大转盘</span>
              </button>
            </div>
            <div className="mt-8 text-[10px] text-gray-500 flex items-center">
              <Dices className="w-3 h-3 mr-1" /> 适度饮酒，量力而行
            </div>
          </div>
        )}

        {/* 玩家管理 */}
        {view === 'players' && (
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center mb-6">
              <button onClick={() => setView('home')}><ChevronLeft /></button>
              <h2 className="text-xl font-bold ml-2">玩家管理 ({players.length})</h2>
            </div>
            <div className="flex mb-4">
              <input 
                type="text" 
                value={newPlayer}
                onChange={(e) => setNewPlayer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPlayer()}
                placeholder="输入昵称..."
                className="flex-1 bg-white/10 border border-white/20 rounded-l-xl px-4 py-3 outline-none focus:border-purple-500 text-white"
              />
              <button onClick={addPlayer} className="bg-purple-600 px-4 rounded-r-xl active:scale-95 transition-transform">
                <Plus />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {players.map((p, i) => (
                <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="font-medium text-lg">{p}</span>
                  <button onClick={() => removePlayer(i)} className="text-gray-500 hover:text-red-400"><X size={18}/></button>
                </div>
              ))}
            </div>
            <button onClick={() => setView('home')} className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-2xl font-bold active:scale-[0.98]">
              完成设置
            </button>
          </div>
        )}

        {/* 真心话大冒险选择 */}
        {view === 'truth-dare' && (
          <div className="h-full flex flex-col p-6 text-center justify-center relative">
            <button onClick={() => setView('home')} className="absolute top-6 left-6"><ChevronLeft /></button>
            <Flame className="w-16 h-16 mx-auto text-orange-500 animate-pulse mb-4" />
            <h2 className="text-3xl font-black mb-8">选择挑战模式</h2>
            <div className="space-y-4">
              <button onClick={() => startTruthDare('truth')} className="w-full bg-blue-600/20 border border-blue-500/50 py-6 rounded-3xl text-2xl font-bold text-blue-400 active:scale-95">
                真心话 (Truth)
              </button>
              <button onClick={() => startTruthDare('dare')} className="w-full bg-red-600/20 border border-red-500/50 py-6 rounded-3xl text-2xl font-bold text-red-400 active:scale-95">
                大冒险 (Dare)
              </button>
            </div>
          </div>
        )}

        {/* 游戏结果显示 */}
        {view === 'result' && (
          <div className="h-full flex flex-col p-6 text-center justify-center">
            <div className="bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-red-500"></div>
              <div className="mb-6">
                <span className="bg-purple-600 text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-black">
                  {currentMode === 'truth' ? 'TRUTH' : 'DARE'} - TARGET PLAYER
                </span>
                <h3 className="text-4xl font-black mt-2 text-yellow-400">{currentPlayer}</h3>
              </div>
              <p className="text-2xl font-medium leading-relaxed italic">"{content}"</p>
            </div>
            <div className="mt-8 space-y-4">
              {/* 修改后的按钮：直接调用逻辑函数，而不改变 view */}
              <button onClick={() => startTruthDare(currentMode)} className="w-full bg-white/10 py-4 rounded-2xl font-bold border border-white/10">
                换一题
              </button>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setView('truth-dare')} className="bg-white/5 py-4 rounded-2xl font-bold border border-white/5 text-sm">
                  换模式
                </button>
                <button onClick={() => setView('home')} className="bg-gradient-to-r from-purple-600 to-pink-600 py-4 rounded-2xl font-bold active:scale-95 text-sm">
                  返回首页
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 我有你没有 */}
        {view === 'never' && (
          <div className="h-full flex flex-col p-6 text-center justify-between">
            <div className="flex items-center">
              <button onClick={() => setView('home')}><ChevronLeft /></button>
              <h2 className="text-xl font-bold ml-2">我有你没有</h2>
            </div>
            <div className="p-8 bg-white/10 border border-white/20 rounded-3xl">
              <h3 className="text-gray-400 mb-4 text-xs font-bold uppercase tracking-widest">做过请喝一口</h3>
              <p className="text-3xl font-black text-green-400">“{content}”</p>
            </div>
            <div className="space-y-4">
              <button onClick={() => setContent(NEVER_HAVE_I_EVER[Math.floor(Math.random() * NEVER_HAVE_I_EVER.length)])} className="w-full bg-green-600 py-6 rounded-3xl text-xl font-bold active:scale-95">下一题</button>
              <button onClick={() => setView('home')} className="w-full text-gray-500 font-medium">返回</button>
            </div>
          </div>
        )}

        {/* 大转盘 */}
        {view === 'wheel' && (
          <div className="h-full flex flex-col p-6 text-center justify-center relative">
            <button onClick={() => setView('home')} className="absolute top-6 left-6"><ChevronLeft /></button>
            <div className="relative mb-12 flex justify-center items-center">
              <div className={`w-64 h-64 rounded-full border-8 border-white/10 flex items-center justify-center relative ${spinning ? 'animate-spin' : ''}`}>
                <div className="w-4 h-6 bg-red-500 absolute -top-4 left-1/2 -translate-x-1/2 z-20 rounded-b-full shadow-lg shadow-red-500/50"></div>
                <div className="text-2xl font-black p-6 text-center">
                  {spinning ? '???' : content}
                </div>
              </div>
            </div>
            <button onClick={spinWheel} disabled={spinning} className={`w-full py-6 rounded-3xl text-2xl font-bold ${spinning ? 'bg-gray-800 text-gray-500' : 'bg-purple-600 active:scale-95 shadow-xl shadow-purple-900/40'}`}>
              {spinning ? '正在抽取...' : '开始抽取'}
            </button>
            <p className="mt-8 text-gray-500 text-sm italic tracking-widest">命运由你掌控</p>
          </div>
        )}

      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.5);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}