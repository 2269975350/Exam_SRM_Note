/* ============================================================
   SOA Exam SRM — Chapter Review & Application Questions
   ============================================================ */

const CHAPTER_QUESTIONS = {
  1: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在精算损失建模中，模型 A 假设理赔额服从两参数 Gamma 分布，模型 B 使用非参数核密度估计（KDE）直接拟合经验分布。若真实理赔数据来自重尾混合分布，且可用样本量较小（$n = 80$），请对比两类方法在<strong>偏差（Bias）、方差（Variance）与模型误设风险</strong>上的表现。</p>`,
      hint: `思考参数方法"先定形式再估参数"与非参数方法"完全由数据决定形状"在小样本和误设下的权衡。`,
      answer: `<p><strong>核心分析：</strong></p>
<ul>
  <li><strong>模型 A（参数分布）：</strong>由于仅需估计 2 个参数，估计量的<strong>方差较低</strong>，在小样本（$n=80$）下较稳定；但如果真实分布是重尾混合分布而强行假设 Gamma，会产生显著的<strong>结构性偏差（模型误设误差）</strong>，尤其是尾部高分位数可能被系统性低估。</li>
  <li><strong>模型 B（非参数分布）：</strong>不对分布形式做强假设，因此<strong>渐近偏差很低</strong>，能捕捉多峰等复杂形状；但在 $n=80$ 的小样本下，局部估计极易受随机波动影响，导致<strong>方差很大</strong>，且在样本稀疏的右尾区域几乎无法提供可靠外推。</li>
</ul>
<p><strong>结论：</strong>小样本时参数模型靠低方差占优，但必须通过 Q-Q 图等检验分布假设是否严重偏离；若偏差过大，可考虑更灵活的参数族（如 Pareto 或混合分布），而非在极小样本下直接退回到高方差非参数方法。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>设真实数据生成过程为 $Y = f(X) + \\varepsilon$，其中 $\\mathbb{E}[\\varepsilon] = 0,\\ \\mathrm{Var}(\\varepsilon) = \\sigma^2$，且 $\\varepsilon$ 与 $X$ 及训练集独立。在测试点 $x_0$ 处，期望测试均方误差可分解为：</p>
<div class="math-display">$$\\mathbb{E}\\big[(y_0 - \\hat{f}(x_0))^2\\big] = \\mathrm{Var}\\big(\\hat{f}(x_0)\\big) + \\big[\\mathrm{Bias}\\big(\\hat{f}(x_0)\\big)\\big]^2 + \\mathrm{Var}(\\varepsilon)$$</div>
<p>请解释：（1）为什么即使拥有无穷多样本和完美算法，测试 MSE 依然存在下界 $\\sigma^2$？（2）若在相同训练集上不断提升模型复杂度，训练 MSE 与测试 MSE 的轨迹为何出现分叉？</p>`,
      hint: `区分可约误差（Reducible Error）与不可约误差（Irreducible Error），并思考模型对训练集中 $\\varepsilon_i$ 的"记忆效应"。`,
      answer: `<p><strong>1. 不可约误差下界：</strong>$\\mathrm{Var}(\\varepsilon) = \\sigma^2$ 代表观测 $y_0$ 中无法由任何 $X$ 的函数解释的随机噪声。即使 $\\hat{f}(x_0) = f(x_0)$（零方差、零偏差），仍有 $\\mathbb{E}[(y_0 - f(x_0))^2] = \\mathbb{E}[\\varepsilon_0^2] = \\sigma^2$，这是预测精度的理论天花板。</p>
<p><strong>2. 训练 MSE 与测试 MSE 分叉原因：</strong></p>
<ul>
  <li><strong>训练 MSE 单调下降：</strong>灵活性越高，模型越有能力去贴合训练样本中的每一个观测点（包括随机噪声 $\\varepsilon_i$），因此训练误差必然持续减小。</li>
  <li><strong>测试 MSE 呈 U 型曲线：</strong>初期增加复杂度主要降低 $[\\mathrm{Bias}(\\hat{f})]^2$，测试 MSE 下降；但越过最优复杂度后，模型开始把训练集的随机噪声当成真实信号来拟合，导致 $\\mathrm{Var}(\\hat{f})$ 急剧上升并超过偏差下降的收益，引发过拟合（Overfitting）。</li>
</ul>`
    },
    {
      type: '场景判断',
      difficulty: '进阶',
      question: `<p>某保险公司需要分别完成两项任务：<br>
任务 1：向监管机构提交汽车险费率因子说明，证明年龄、驾龄与赔付率之间的边际影响方向及显著性；<br>
任务 2：在理赔反欺诈系统中，根据上百个行为特征与历史文本指标最大化识别欺诈案件的准确率。<br>
请结合 <strong>Flexibility vs Interpretability</strong> 权衡，为两项任务选择合适类型的模型并说明理由。</p>`,
      hint: `监管合规关注变量作用机制与参数解释，风控预警关注样本外预测精度。`,
      answer: `<p><strong>任务 1 应选择低灵活性、高可解释性的参数模型</strong>（如线性回归或 GLM）：监管审查要求清晰量化每个自变量的边际效应（例如系数符号、置信区间与检验 p 值），黑箱模型无法给出透明可审计的定价依据。</p>
<p><strong>任务 2 可选择高灵活性模型</strong>（如梯度提升树或神经网络）：反欺诈系统往往存在高度非线性与复杂高阶交互特征，首要目标是降低预测误差（提高查准率/查全率），对单个特征是否具有简单线性解释的要求相对次要。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>某同学认为："只要真实函数 $f(X)$ 非常复杂，就应该无条件使用最灵活的非参数模型，因为它的偏差最低。" 请指出这一观点在有限样本下可能出错的两个场景。</p>`,
      hint: `考虑训练样本量 $n$ 与特征维度 $p$ 的相对大小，以及信噪比 $\\mathrm{Var}(f(X)) / \\sigma^2$。`,
      answer: `<p>该观点忽略了<strong>方差项 $\\mathrm{Var}(\\hat{f})$</strong> 对测试误差的贡献，在以下两类场景下高灵活模型反而表现更差：</p>
<ol>
  <li><strong>小样本或高维稀疏数据（$n$ 较小或 $p$ 较大）：</strong>灵活模型需要大量样本来估计局部结构；样本不足时方差会暴涨，此时带偏差但方差极低的简单模型（如线性回归）往往获得更低的测试 MSE。</li>
  <li><strong>低信噪比场景（$\\sigma^2$ 很大）：</strong>噪声掩盖了真实非线性形状，灵活模型极易把随机噪声误认为复杂信号而过拟合。</li>
</ol>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知某批保单理赔额（单位：千元）的五数概括为：最小值 $= 1.2$，$Q_1 = 4.0$，中位数 $= 6.5$，$Q_3 = 11.0$，最大值 $= 32.0$，样本均值为 $8.4$。请回答：<br>
（1）按箱线图常用的 $1.5 \\times \\text{IQR}$ 准则，上须边界（upper fence）是多少？最大值 $32.0$ 是否会被标记为离群值？<br>
（2）仅从五数概括与均值，你能判断该分布的偏态方向吗？</p>`,
      hint: `$\\text{IQR} = Q_3 - Q_1$，上界为 $Q_3 + 1.5 \\times \\text{IQR}$；比较 $Q_3 - \\text{Median}$ 与 $\\text{Median} - Q_1$。`,
      answer: `<p><strong>（1）离群值判定：</strong></p>
<ul>
  <li>四分位距 $\\text{IQR} = Q_3 - Q_1 = 11.0 - 4.0 = 7.0$。</li>
  <li>上须理论边界 $= Q_3 + 1.5 \\times \\text{IQR} = 11.0 + 1.5 \\times 7.0 = 21.5$。</li>
  <li>由于最大值 $32.0 \\gt 21.5$，在箱线图中 $32.0$ 会被单独标记为<strong>上端离群值（outlier）</strong>。</li>
</ul>
<p><strong>（2）偏态方向：</strong>右偏（正偏）。一方面 $Q_3 - \\text{Median} = 4.5 \\gt \\text{Median} - Q_1 = 2.5$ 且上端极值拉长；另一方面样本均值 $8.4 \\gt$ 中位数 $6.5$，进一步印证存在右尾长拖尾。</p>`
    },
    {
      type: '图像诊断',
      difficulty: '挑战',
      question: `<p>在正态 Q-Q 图（横轴为标准正态理论分位数 $z_q$，纵轴为样本分位数 $y_q$）中，若观察到以下两种典型偏离对角线的形态，分别对应什么分布特征？<br>
（1）两端均偏离直线：左端点明显位于直线<strong>下方</strong>，右端点明显位于直线<strong>上方</strong>（整体呈倒 S 或拉伸 S 形）；<br>
（2）整体呈<strong>下凸弧形</strong>（左端和右端均在直线之上，中间段在直线之下）。</p>`,
      hint: `分位数越往右越大；右尾高于理论正态分位数意味着右尾比正态更长或更重。`,
      answer: `<p><strong>（1）重尾分布（Heavy-tailed / Leptokurtic）：</strong>右端样本分位数比正态预测的更大（极端大值更多），左端样本分位数比正态预测的更小（极端小值更多），即两侧尾部都比正态分布更厚（例如 $t$ 分布）。</p>
<p><strong>（2）右偏分布（Right-skewed）：</strong>右尾分位数被明显拉高，而左端受下界限制未能向负方向延伸得像正态那么远，因此左端相对正态理论值也偏高（例如对数正态或指数分布）。此时通常可考虑对响应变量做对数变换后再检验 Q-Q 图。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>当真实关系恰好为严格线性 $Y = \\beta_0 + \\beta_1 X + \\varepsilon$ 时，如果改用非常灵活的非参数方法（如极小带宽的局部回归或极小 $K$ 的 KNN）拟合，其测试 MSE 与普通线性回归相比会如何？为什么？</p>`,
      hint: `线性回归在真实关系线性时偏差是多少？方差呢？`,
      answer: `<p>测试 MSE 通常会<strong>明显变差（更大）</strong>。原因在于：</p>
<ul>
  <li>当真实模型就是线性时，普通线性回归的<strong>偏差接近 0</strong>（无模型误设），同时只估计 2 个参数，<strong>方差极低</strong>；</li>
  <li>高灵活非参数方法虽然偏差也很低，但它没有利用"线性"这一先验结构，需要花费大量自由度在局部反复拟合噪声，引入显著更高的<strong>方差</strong>，从而使测试 MSE 高于线性回归。</li>
</ul>`
    },
    {
      type: '模型对比',
      difficulty: '进阶',
      question: `<p>下表记录了某回归问题上 3 个候选模型在固定测试集上的分解结果（已知不可约误差 $\\sigma^2 = 4$）：</p>
<ul>
  <li>模型 I：$\\mathrm{Bias}^2 = 9.0,\\ \\mathrm{Var} = 0.5$</li>
  <li>模型 II：$\\mathrm{Bias}^2 = 1.5,\\ \\mathrm{Var} = 2.0$</li>
  <li>模型 III：$\\mathrm{Bias}^2 = 0.2,\\ \\mathrm{Var} = 8.5$</li>
</ul>
<p>请计算各模型的期望测试 MSE 并排序，同时指出哪个模型明显处于<strong>欠拟合</strong>、哪个处于<strong>过拟合</strong>状态。</p>`,
      hint: `套用 $\\mathrm{Test\\ MSE} = \\mathrm{Bias}^2 + \\mathrm{Var} + \\sigma^2$。`,
      answer: `<p><strong>各模型期望测试 MSE：</strong></p>
<ul>
  <li>模型 I：$9.0 + 0.5 + 4.0 = \\mathbf{13.5}$ —— 偏差极高、方差极低，处于<strong>欠拟合（Underfitting）</strong>，模型过于简单。</li>
  <li>模型 II：$1.5 + 2.0 + 4.0 = \\mathbf{7.5}$ —— 偏差与方差取得较好平衡，测试 MSE <strong>最优</strong>。</li>
  <li>模型 III：$0.2 + 8.5 + 4.0 = \\mathbf{12.7}$ —— 偏差几乎消尽但方差急剧膨胀，处于<strong>过拟合（Overfitting）</strong>，复杂度过高。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>解释为什么 "高灵活性通常导致低可解释性" 这一规律，并举例说明：如果模型从线性回归改为带有大量交互项和高次多项式的回归，它在<strong>参数化归类</strong>与<strong>可解释性</strong>上各自发生了什么变化？</p>`,
      hint: `参数化模型中参数数量暴增或高度非线性变换后，单个系数还能直接解读吗？`,
      answer: `<p>高灵活性往往意味着引入大量局部自由度、非线性变换或高阶交互，使得输入 $X_j$ 与输出 $Y$ 之间不再存在全局一致、可独立剥离的边际变化率，因此人脑难以直观追踪单个变量的影响机制。</p>
<p><strong>具体变化：</strong>带高次项与大量交互项的多项式回归<strong>仍属于参数模型</strong>（因为函数形式事先给定且参数个数有限），但其灵活性大幅提高；同时<strong>可解释性显著下降</strong>——此时 $X_1$ 的系数不再代表 $X_1$ 的独立效应，还必须结合 $X_1^2$、$X_1 X_2$ 等项综合评估，边际效应随各特征当前取值而变化。</p>`
    },
    {
      type: '综合应用',
      difficulty: '进阶',
      question: `<p>你在两个不同规模的数据集上拟合同一个高度灵活的模型：数据集 A 有 $n = 150$ 条记录，数据集 B 有 $n = 50{,}000$ 条记录（两者的真实 $f(X)$ 与 $\\sigma^2$ 完全相同）。请问从 A 到 B，该模型的<strong>方差</strong>和<strong>偏差</strong>会如何变化？最优模型复杂度通常会向左还是向右移动？</p>`,
      hint: `大样本能压低估计方差，从而允许模型去拟合更精细的模式。`,
      answer: `<p>从 $n = 150$ 增加到 $n = 50{,}000$：</p>
<ul>
  <li>对同一固定灵活度的模型，其<strong>方差大幅下降</strong>（估计量更稳定），而由模型结构限制决定的<strong>近似偏差基本不变</strong>。</li>
  <li>因此，在偏差-方差权衡中，<strong>最优模型复杂度会向右移动（变得更灵活）</strong>：大样本支持我们使用更复杂的模型进一步压低偏差，而不至于立即被高方差惩罚。</li>
</ul>`
    }
  ],

  2: [
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>在简单线性回归模型 $Y_i = \\beta_0 + \\beta_1 X_i + \\varepsilon_i$ 中，经典假设强调："$\\varepsilon_i$ 与 $X_i$ 独立，且各 $\\varepsilon_i$ 相互独立"。为什么<strong>不能</strong>说 "$\\varepsilon_i$ 与 $Y_i$ 独立"？并请进一步区分真实误差项 $\\varepsilon_i$ 与样本残差 $e_i = y_i - \\hat{y}_i$ 在独立性和方差上的区别。</p>`,
      hint: `直接计算 $\\mathrm{Cov}(\\varepsilon_i, Y_i)$，并回顾残差满足的线性约束 $\\sum e_i = 0$。`,
      answer: `<p><strong>1. 为何 $\\varepsilon_i$ 与 $Y_i$ 不独立：</strong>由模型方程直接计算协方差（给定 $X_i$ 或对 $X_i$ 取期望）：</p>
<div class="math-display">$$\\mathrm{Cov}(\\varepsilon_i, Y_i) = \\mathrm{Cov}(\\varepsilon_i, \\beta_0 + \\beta_1 X_i + \\varepsilon_i) = \\mathrm{Cov}(\\varepsilon_i, \\varepsilon_i) = \\sigma^2 \\gt 0$$</div>
<p>两者正相关（因为 $Y_i$ 本身由 $\\varepsilon_i$ 直接驱动），绝非独立。</p>
<p><strong>2. $\\varepsilon_i$ 与 $e_i$ 的本质差异：</strong></p>
<ul>
  <li>$\\varepsilon_i$ 是不可观测的总体随机误差，假设为独立同分布 $\\varepsilon_i \\stackrel{\\text{i.i.d.}}{\\sim} N(0, \\sigma^2)$。</li>
  <li>$e_i = y_i - \\hat{y}_i$ 是基于样本估计 $\\hat{\\beta}_0, \\hat{\\beta}_1$ 算出的残差。由于受 $\\sum e_i = 0$ 与 $\\sum x_i e_i = 0$ 两个约束，不同观测的残差 $e_i$ 与 $e_j$ <strong>并不相互独立</strong>，且各残差的方差 $\\mathrm{Var}(e_i) = (1 - h_{ii})\\sigma^2$ <strong>并不完全相等</strong>。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>写出简单线性回归（含截距项 $\\beta_0$）的最小二乘目标函数 $S(\\beta_0, \\beta_1) = \\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$，通过求偏导数给出正规方程（normal equations），并据此严格证明：</p>
<ol>
  <li>样本残差之和必为零：$\\sum_{i=1}^n e_i = 0$；</li>
  <li>回归直线必经过样本均值点 $(\\bar{x}, \\bar{y})$；</li>
  <li>若模型<strong>强行去掉截距项</strong>（强制过原点 $y_i = \\beta_1 x_i + \\varepsilon_i$），残差之和 $\\sum e_i$ 还会必然等于 0 吗？</li>
</ol>`,
      hint: `令 $\\partial S / \\partial \\beta_0 = 0$ 与 $\\partial S / \\partial \\beta_1 = 0$；去掉 $\\beta_0$ 后第一个正规方程就不存在了。`,
      answer: `<p><strong>1. 求偏导得正规方程：</strong></p>
<div class="math-display">$$\\frac{\\partial S}{\\partial \\beta_0} = -2\\sum_{i=1}^n (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = -2\\sum_{i=1}^n e_i = 0 \\implies \\sum_{i=1}^n e_i = 0$$</div>
<div class="math-display">$$\\frac{\\partial S}{\\partial \\beta_1} = -2\\sum_{i=1}^n x_i (y_i - \\hat{\\beta}_0 - \\hat{\\beta}_1 x_i) = -2\\sum_{i=1}^n x_i e_i = 0$$</div>
<p><strong>2. 过点 $(\\bar{x}, \\bar{y})$：</strong>将第一个正规方程两边同除以 $n$，得 $\\bar{y} - \\hat{\\beta}_0 - \\hat{\\beta}_1 \\bar{x} = 0$，即 $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x}$，故 $x = \\bar{x}$ 时 $\\hat{y} = \\bar{y}$。</p>
<p><strong>3. 无截距模型：</strong>若去掉 $\\beta_0$，则不再有 $\\partial S/\\partial \\beta_0 = 0$ 这一约束（仅剩 $\\sum x_i e_i = 0$），因此<strong>一般不再满足 $\\sum e_i = 0$</strong>。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>对某 10 份车险保单记录了司机驾龄 $x$（年）与年度理赔额 $y$（千元），汇总统计如下：</p>
<div class="math-display">$$n = 10,\\quad \\sum x_i = 60,\\quad \\sum y_i = 50,\\quad \\sum x_i^2 = 460,\\quad \\sum y_i^2 = 310,\\quad \\sum x_i y_i = 250$$</div>
<p>请计算：（1）样本方差 $s_x^2, s_y^2$ 与样本协方差 $cv_{xy}$；（2）最小二乘估计 $\\hat{\\beta}_1$ 与 $\\hat{\\beta}_0$；（3）样本相关系数 $r_{xy}$，并利用 $\\hat{\\beta}_1 = r_{xy}\\frac{s_y}{s_x}$ 交叉验证你的结果。</p>`,
      hint: `先算 $\\bar{x} = 6,\\ \\bar{y} = 5$，注意协方差与方差分母均为 $n - 1 = 9$。`,
      answer: `<p><strong>（1）基本样本统计量：</strong>$\\bar{x} = 6,\\ \\bar{y} = 5$。</p>
<ul>
  <li>$\\sum(x_i - \\bar{x})^2 = \\sum x_i^2 - n\\bar{x}^2 = 460 - 10 \\times 36 = 100 \\implies s_x^2 = \\frac{100}{9},\\ s_x = \\frac{10}{3}$。</li>
  <li>$\\sum(y_i - \\bar{y})^2 = \\sum y_i^2 - n\\bar{y}^2 = 310 - 10 \\times 25 = 60 \\implies s_y^2 = \\frac{60}{9} = \\frac{20}{3},\\ s_y = \\frac{\\sqrt{60}}{3}$。</li>
  <li>$\\sum(x_i - \\bar{x})(y_i - \\bar{y}) = \\sum x_i y_i - n\\bar{x}\\bar{y} = 250 - 10 \\times 6 \\times 5 = -50 \\implies cv_{xy} = -\\frac{50}{9}$。</li>
</ul>
<p><strong>（2）OLS 系数估计：</strong></p>
<div class="math-display">$$\\hat{\\beta}_1 = \\frac{-50}{100} = -0.5,\\qquad \\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1 \\bar{x} = 5 - (-0.5)(6) = 8$$</div>
<p><strong>（3）相关系数与交叉验证：</strong></p>
<div class="math-display">$$r_{xy} = \\frac{-50}{\\sqrt{100 \\times 60}} = -\\frac{5}{\\sqrt{60}} \\approx -0.6455$$</div>
<p>代入验证：$r_{xy}\\frac{s_y}{s_x} = \\left(-\\frac{5}{\\sqrt{60}}\\right) \\cdot \\frac{\\sqrt{60}/3}{10/3} = -\\frac{5}{10} = -0.5 = \\hat{\\beta}_1$，完全一致。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么公式 $\\hat{\\beta}_1 = r_{xy}\\frac{s_y}{s_x}$ 在统计学中能解释著名的"<strong>向均值回归（Regression to the Mean）</strong>"现象？假设某考试两次测验得分均值为 70、标准差均为 10，相关系数 $r = 0.6$，某学生第一次考了 90 分，预测其第二次得分是多少？</p>`,
      hint: `把预测值写成标准化形式：$\\frac{\\hat{y} - \\bar{y}}{s_y} = r_{xy} \\frac{x - \\bar{x}}{s_x}$。`,
      answer: `<p><strong>原理推导：</strong>由 $\\hat{y} = \\bar{y} + \\hat{\\beta}_1(x - \\bar{x})$ 与 $\\hat{\\beta}_1 = r_{xy}\\frac{s_y}{s_x}$，整理可得：</p>
<div class="math-display">$$\\frac{\\hat{y} - \\bar{y}}{s_y} = r_{xy} \\cdot \\frac{x - \\bar{x}}{s_x}$$</div>
<p>只要不完全线性相关（$|r_{xy}| \\lt 1$），$X$ 偏离均值 $k$ 个标准差时，$Y$ 的条件期望预测仅偏离均值 $r_{xy} \\cdot k$ 个标准差，幅度更接近样本均值。</p>
<p><strong>数值计算：</strong>第一次得分 90 分比均值高 $2$ 个标准差，则第二次预测为：</p>
<div class="math-display">$$\\hat{y} = 70 + 0.6 \\times \\frac{10}{10} \\times (90 - 70) = 70 + 12 = 82\\text{ 分}$$</div>
<p>尽管 82 分仍高于均值 70，但比第一次的 90 分更向均值回落。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>假设在原有回归数据中，我们将自变量与因变量分别做线性尺度变换：$x_i^* = a x_i + b$（$a \\neq 0$）以及 $y_i^* = c y_i + d$（$c \\neq 0$）。请推导新 OLS 回归的斜率 $\\hat{\\beta}_1^*$、截距 $\\hat{\\beta}_0^*$、相关系数 $r_{x^* y^*}$ 以及新残差 $e_i^*$ 与原量的关系。</p>`,
      hint: `利用 $s_{x^*} = |a| s_x$、$cv_{x^* y^*} = a c \\cdot cv_{xy}$ 的性质。`,
      answer: `<p>由于平移常数 $b, d$ 不影响离差，缩放因子分别作用于各离差项：</p>
<ul>
  <li><strong>斜率：</strong>$\\hat{\\beta}_1^* = \\frac{\\sum a(x_i - \\bar{x}) \\cdot c(y_i - \\bar{y})}{\\sum a^2(x_i - \\bar{x})^2} = \\frac{c}{a}\\hat{\\beta}_1$。</li>
  <li><strong>截距：</strong>$\\hat{\\beta}_0^* = \\bar{y}^* - \\hat{\\beta}_1^* \\bar{x}^* = (c\\bar{y} + d) - \\frac{c}{a}\\hat{\\beta}_1(a\\bar{x} + b) = c\\hat{\\beta}_0 + d - \\frac{bc}{a}\\hat{\\beta}_1$。</li>
  <li><strong>相关系数：</strong>$r_{x^* y^*} = \\frac{ac}{\\lvert a \\rvert \\lvert c \\rvert} r_{xy} = \\operatorname{sign}(ac)\\, r_{xy}$（仅当 $a,c$ 异号时变号，绝对值不变）。</li>
  <li><strong>残差：</strong>$\\hat{y}_i^* = c\\hat{y}_i + d$，故 $e_i^* = y_i^* - \\hat{y}_i^* = c(y_i - \\hat{y}_i) = c e_i$。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>有人分别做了两次简单线性回归：一次用 $Y$ 对 $X$ 回归得到斜率 $\\hat{\\beta}_{Y \\mid X} = 0.8$；另一次把两者对调，用 $X$ 对 $Y$ 回归得到斜率 $\\hat{\\beta}_{X \\mid Y}$。请问 $\\hat{\\beta}_{X \\mid Y}$ 是否等于 $1 / 0.8 = 1.25$？在什么条件下两斜率之积才恰好等于 1？</p>`,
      hint: `写出两个斜率用 $r_{xy}, s_x, s_y$ 表示的公式并相乘。`,
      answer: `<p><strong>不等于 $1.25$（一般更小）。</strong>原因在于两者的表达式分别为：</p>
<div class="math-display">$$\\hat{\\beta}_{Y \\mid X} = r_{xy}\\frac{s_y}{s_x},\\qquad \\hat{\\beta}_{X \\mid Y} = r_{xy}\\frac{s_x}{s_y}$$</div>
<p>两者相乘得：</p>
<div class="math-display">$$\\hat{\\beta}_{Y \\mid X} \\cdot \\hat{\\beta}_{X \\mid Y} = r_{xy}^2 \\le 1$$</div>
<p>只有当 $|r_{xy}| = 1$（所有数据点严格落在一条直线上，零残差）时，两斜率才互为倒数。通常 $|r_{xy}| \\lt 1$，因为前者最小化竖直方向残差平方和，后者最小化水平方向残差平方和。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在多元线性回归矩阵形式 $\\boldsymbol{y} = \\boldsymbol{X}\\boldsymbol{\\beta} + \\boldsymbol{\\varepsilon}$ 中，请通过最小化矩阵形式的残差平方和 $S(\\boldsymbol{\\beta}) = (\\boldsymbol{y} - \\boldsymbol{X}\\boldsymbol{\\beta})'(\\boldsymbol{y} - \\boldsymbol{X}\\boldsymbol{\\beta})$ 推导 $\\hat{\\boldsymbol{\\beta}} = (\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{X}'\\boldsymbol{y}$，并说明要使 $(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$ 存在，设计矩阵 $\\boldsymbol{X}$ 必须满足什么条件？</p>`,
      hint: `展开二次型并用矩阵求导公式 $\\frac{\\partial (\\boldsymbol{a}'\\boldsymbol{\\beta})}{\\partial \\boldsymbol{\\beta}} = \\boldsymbol{a}$ 和 $\\frac{\\partial (\\boldsymbol{\\beta}'\\boldsymbol{A}\\boldsymbol{\\beta})}{\\partial \\boldsymbol{\\beta}} = 2\\boldsymbol{A}\\boldsymbol{\\beta}$（对称阵 $\\boldsymbol{A}$）。`,
      answer: `<p><strong>推导过程：</strong>展开目标函数（注意 $\\boldsymbol{y}'\\boldsymbol{X}\\boldsymbol{\\beta}$ 为标量，等于其转置 $\\boldsymbol{\\beta}'\\boldsymbol{X}'\\boldsymbol{y}$）：</p>
<div class="math-display">$$S(\\boldsymbol{\\beta}) = \\boldsymbol{y}'\\boldsymbol{y} - 2\\boldsymbol{\\beta}'\\boldsymbol{X}'\\boldsymbol{y} + \\boldsymbol{\\beta}'(\\boldsymbol{X}'\\boldsymbol{X})\\boldsymbol{\\beta}$$</div>
<p>对 $\\boldsymbol{\\beta}$ 求梯度并令其为零：</p>
<div class="math-display">$$\\frac{\\partial S}{\\partial \\boldsymbol{\\beta}} = -2\\boldsymbol{X}'\\boldsymbol{y} + 2(\\boldsymbol{X}'\\boldsymbol{X})\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{0} \\implies (\\boldsymbol{X}'\\boldsymbol{X})\\hat{\\boldsymbol{\\beta}} = \\boldsymbol{X}'\\boldsymbol{y}$$</div>
<p>当 $\\boldsymbol{X}'\\boldsymbol{X}$ 可逆时，左乘 $(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$ 即得 $\\hat{\\boldsymbol{\\beta}} = (\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{X}'\\boldsymbol{y}$。</p>
<p><strong>可逆条件：</strong>$\\boldsymbol{X}$（$n \\times (k+1)$ 矩阵）必须<strong>列满秩（full column rank $= k+1$）</strong>，即不存在任何自变量可以写成其他自变量（含常数列 1）的精确线性组合（无完全多重共线性），且样本量需满足 $n \\ge k + 1$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '进阶',
      question: `<p>利用多元回归的正规方程 $\\boldsymbol{X}'(\\boldsymbol{y} - \\boldsymbol{X}\\hat{\\boldsymbol{\\beta}}) = \\boldsymbol{0}$，证明预测值向量 $\\hat{\\boldsymbol{y}} = \\boldsymbol{X}\\hat{\\boldsymbol{\\beta}}$ 与残差向量 $\\boldsymbol{e} = \\boldsymbol{y} - \\hat{\\boldsymbol{y}}$ 必然正交，即 $\\sum_{i=1}^n \\hat{y}_i e_i = 0$，并说明这一性质的几何意义。</p>`,
      hint: `将 $\\hat{\\boldsymbol{y}}'\\boldsymbol{e}$ 写成 $\\hat{\\boldsymbol{\\beta}}'\\boldsymbol{X}'\\boldsymbol{e}$。`,
      answer: `<p><strong>证明：</strong>由正规方程知 $\\boldsymbol{X}'\\boldsymbol{e} = \\boldsymbol{X}'(\\boldsymbol{y} - \\boldsymbol{X}\\hat{\\boldsymbol{\\beta}}) = \\boldsymbol{0}$。因此：</p>
<div class="math-display">$$\\sum_{i=1}^n \\hat{y}_i e_i = \\hat{\\boldsymbol{y}}'\\boldsymbol{e} = (\\boldsymbol{X}\\hat{\\boldsymbol{\\beta}})'\\boldsymbol{e} = \\hat{\\boldsymbol{\\beta}}'(\\boldsymbol{X}'\\boldsymbol{e}) = \\hat{\\boldsymbol{\\beta}}' \\cdot \\boldsymbol{0} = 0$$</div>
<p><strong>几何意义：</strong>$\\hat{\\boldsymbol{y}}$ 是观测向量 $\\boldsymbol{y}$ 在矩阵 $\\boldsymbol{X}$ 的列空间（所有预测变量张成的超平面）上的<strong>正交投影</strong>，而残差 $\\boldsymbol{e} = \\boldsymbol{y} - \\hat{\\boldsymbol{y}}$ 垂直于整个 $\\boldsymbol{X}$ 列空间，自然也垂直于位于该列空间内的 $\\hat{\\boldsymbol{y}}$。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '进阶',
      question: `<p>如果在真实数据中，误差项满足 $\\mathbb{E}[\\varepsilon_i \\mid X_i] = 0$，但存在严重的<strong>异方差（heteroscedasticity）</strong>，即 $\\mathrm{Var}(\\varepsilon_i \\mid X_i) = \\sigma_i^2$ 随 $X_i$ 增大而增大。请问普通最小二乘估计量 $\\hat{\\boldsymbol{\\beta}}$ 是否还是<strong>无偏的</strong>？它又失去了哪些优良性质？</p>`,
      hint: `验证 $\\mathbb{E}[\\hat{\\boldsymbol{\\beta}} \\mid \\boldsymbol{X}]$ 需要用到方差恒定假设吗？但是方差公式 $\\mathrm{Var}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$ 呢？`,
      answer: `<p><strong>1. 无偏性仍然成立：</strong>只要 $\\mathbb{E}[\\boldsymbol{\\varepsilon} \\mid \\boldsymbol{X}] = \\boldsymbol{0}$，就有：</p>
<div class="math-display">$$\\mathbb{E}[\\hat{\\boldsymbol{\\beta}} \\mid \\boldsymbol{X}] = \\boldsymbol{\\beta} + (\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{X}'\\mathbb{E}[\\boldsymbol{\\varepsilon} \\mid \\boldsymbol{X}] = \\boldsymbol{\\beta}$$</div>
<p>因此异方差<strong>不会破坏 OLS 估计量的无偏性</strong>。</p>
<p><strong>2. 损失的性质：</strong></p>
<ul>
  <li>不再是<strong>最佳线性无偏估计（BLUE）</strong>（异方差下加权最小二乘 WLS 方差更小）。</li>
  <li>常规标准误公式 $s^2(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$ <strong>不再正确</strong>，导致 $t$ 检验、$F$ 检验及置信/预测区间失效。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>在研究车险索赔金额 $Y$ 与车主年龄 $X_1$、车辆马力 $X_2$ 的关系时，仅用 $X_1$ 做简单回归得到的系数 $\\tilde{\\beta}_1$ 为正，但同时纳入 $X_1$ 和 $X_2$ 做多元回归后，系数 $\\hat{\\beta}_1$ 却变为负值。从参数估计的角度解释这怎么可能发生？</p>`,
      hint: `简单回归忽略 $X_2$ 时会把通过 $X_1$ 与 $X_2$ 关联产生的效应也吸收进 $\\tilde{\\beta}_1$（遗漏变量偏误）。`,
      answer: `<p>这在多元回归中完全可能发生（辛普森悖论 / 遗漏变量偏误效应）。</p>
<ul>
  <li>在多元回归矩阵解 $(\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{X}'\\boldsymbol{y}$ 中，$\\hat{\\beta}_1$ 度量的是<strong>控制 $X_2$（车辆马力）不变时</strong>，年龄 $X_1$ 对索赔金额的偏效应（例如同款车下年纪大反而更稳健，$\\hat{\\beta}_1 \\lt 0$）。</li>
  <li>而在简单回归中，若年纪较大的人往往购买马力更大、价值更高的豪车（$\\mathrm{Cov}(X_1, X_2) \\gt 0$），且马力越大赔付越高（$\\beta_2 \\gt 0$），则忽略 $X_2$ 后，简单回归斜率近似为 $\\beta_1 + \\beta_2 \\frac{\\mathrm{Cov}(X_1, X_2)}{\\mathrm{Var}(X_1)}$，当后一项的正向混杂效应压过 $\\beta_1$ 的负效应时，简单斜率 $\\tilde{\\beta}_1$ 就会反转为正。</li>
</ul>`
    }
  ],

  3: [
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>证明总平方和分解公式 $SST = SSR + SSE$，即：</p>
<div class="math-display">$$\\sum_{i=1}^n (y_i - \\bar{y})^2 = \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2 + \\sum_{i=1}^n (y_i - \\hat{y}_i)^2$$</div>
<p>并指明证明中用到了第 2 章的哪两条性质？如果回归模型<strong>没有截距项</strong>，这个分解恒等式还成立吗？</p>`,
      hint: `将 $y_i - \\bar{y} = (y_i - \\hat{y}_i) + (\\hat{y}_i - \\bar{y})$ 平方求和，验证交叉项为 0。`,
      answer: `<p><strong>证明：</strong>将 $y_i - \\bar{y} = e_i + (\\hat{y}_i - \\bar{y})$ 两边平方并求和：</p>
<div class="math-display">$$\\sum_{i=1}^n (y_i - \\bar{y})^2 = \\sum_{i=1}^n e_i^2 + \\sum_{i=1}^n (\\hat{y}_i - \\bar{y})^2 + 2\\sum_{i=1}^n e_i(\\hat{y}_i - \\bar{y})$$</div>
<p>交叉项可拆分为 $2\\sum e_i\\hat{y}_i - 2\\bar{y}\\sum e_i$。由第 2 章含截距 OLS 的性质知 $\\sum e_i = 0$ 且 $\\sum \\hat{y}_i e_i = 0$，故交叉项恒为 0，从而 $SST = SSE + SSR$。</p>
<p><strong>无截距模型：</strong>没有截距时通常 $\\sum e_i \\neq 0$，因此交叉项 $-2\\bar{y}\\sum e_i$ 一般不为 0，$SST = SSR + SSE$ <strong>不再成立</strong>（甚至可能出现 $SSR \\gt SST$ 或按 $1 - SSE/SST$ 算出的 $R^2$ 为负）。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么勘误表中特别强调："RSE 是误差项 $\\varepsilon$ 的标准差 $\\sigma$ 的估计量（即给定 $X$ 时 $Y$ 的条件标准差），<em>不是</em> $Y$ 的边际标准差 $s_y$"？两者的大小通常有什么关系？分母为什么是 $n - k - 1$ 而不是 $n$？</p>`,
      hint: `对比 $s_y = \\sqrt{SST/(n-1)}$ 与 $RSE = \\sqrt{SSE/(n-k-1)}$。`,
      answer: `<p><strong>概念区分：</strong>$s_y = \\sqrt{\\frac{SST}{n-1}}$ 衡量的是在不看任何自变量 $X$ 时 $Y$ 的总离散程度（边际标准差）；而 $RSE = \\sqrt{\\frac{SSE}{n-k-1}}$ 衡量的是<strong>扣除 $X$ 所能解释的变异之后</strong>，真实值 $Y$ 围绕回归均值 $\\mathbb{E}[Y\\mid X]$ 的波动（条件标准差 $\\sigma$ 的估计）。只要 $X$ 对 $Y$ 有解释力，RSE 通常明显小于 $s_y$。</p>
<p><strong>自由度 $n - k - 1$ 的原因：</strong>因为 $\\hat{y}_i$ 是通过估计 $k+1$ 个参数（$\\beta_0, \\beta_1, \\dots, \\beta_k$）得到的，相当于对残差施加了 $k+1$ 个线性约束（损失了 $k+1$ 个自由度）。若除以 $n$ 会系统性低估 $\\sigma^2$，除以 $n - k - 1$ 才能保证 $\\widehat{\\sigma}^2 = MSE = \\frac{SSE}{n-k-1}$ 是 $\\sigma^2$ 的无偏估计。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某多元线性回归有 $n = 25$ 个样本和 $k = 4$ 个自变量（含截距），已知部分统计量如下：$SST = 400$，决定系数 $R^2 = 0.75$。请完整重构 ANOVA 表中的每一格数值（Source、Sum of Squares、d.f.、Mean Square），并求出残差标准误 $RSE$。</p>`,
      hint: `先由 $R^2 = SSR/SST$ 算出 $SSR$ 和 $SSE$，再分别除以自由度 $k=4$ 和 $n-k-1=20$。`,
      answer: `<p><strong>计算步骤：</strong></p>
<ul>
  <li>$SSR = R^2 \\cdot SST = 0.75 \\times 400 = 300$，$SSE = SST - SSR = 400 - 300 = 100$。</li>
  <li>自由度：Regression $\\text{d.f.} = k = 4$；Error $\\text{d.f.} = n - k - 1 = 25 - 4 - 1 = 20$；Total $\\text{d.f.} = n - 1 = 24$。</li>
  <li>均方：$MSR = 300/4 = 75$；$MSE = 100/20 = 5$；Total MS $= 400/24 \\approx 16.67$。</li>
  <li>$RSE = \\sqrt{MSE} = \\sqrt{5} \\approx 2.236$。</li>
</ul>
<table>
  <thead><tr><th>Source</th><th>SS</th><th>d.f.</th><th>MS</th></tr></thead>
  <tbody>
    <tr><td>Regression</td><td>300</td><td>4</td><td>75</td></tr>
    <tr><td>Error</td><td>100</td><td>20</td><td>5</td></tr>
    <tr><td>Total</td><td>400</td><td>24</td><td>16.67</td></tr>
  </tbody>
</table>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>关于决定系数 $R^2$，请判断以下说法的正误并给出严格理由：<br>
（1）"在任意多元线性回归中，$R^2$ 等于 $y$ 与 $x_1$ 的相关系数平方 $r_{yx_1}^2$。"<br>
（2）"向线性回归模型中再加入一个完全无关的随机噪声变量 $x_{k+1}$，会导致 $R^2$ 降低。"<br>
（3）"在比较两个不同数据集（各自有不同的 $Y$）或不同变换后的响应变量（$Y$ vs $\\ln Y$）时，可以直接比较它们的 $R^2$ 高低。"</p>`,
      hint: `回忆 $R^2$ 与 $\\mathrm{Corr}(y, \\hat{y})^2$ 的关系、OLS 最小化 $SSE$ 的单调性，以及 $SST$ 的基准问题。`,
      answer: `<p><strong>（1）错误：</strong>仅在含截距的<strong>简单线性回归</strong>中 $R^2 = r_{xy}^2$。在多元回归中，$R^2$ 等于实际值 $y$ 与拟合值 $\\hat{y}$ 的相关系数平方 $r_{y\\hat{y}}^2$，而非某单个自变量的相关系数平方。</p>
<p><strong>（2）错误：</strong>由于 OLS 在含更多变量的子空间上最小化 $SSE$，即使新变量是纯噪声，只要令其系数为 0 就能保持原 $SSE$ 不变，因此 $SSE$ <strong>绝对不会增大</strong>（几乎总是略微减小），而 $SST$ 不变，故 $R^2 = 1 - SSE/SST$ <strong>只会单调不减（通常略微增大）</strong>。</p>
<p><strong>（3）错误：</strong>$R^2$ 的分母是对应响应变量的 $SST$。当响应变量做了非线性变换（如 $Y$ 变为 $\\ln Y$）或样本不同时，$SST$ 完全不同，直接比较 $R^2$ 没有意义。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>已知协方差矩阵 $\\mathrm{Var}(\\hat{\\boldsymbol{\\beta}}) = \\sigma^2(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$。请针对简单线性回归模型 $y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$，直接写出 $\\boldsymbol{X}'\\boldsymbol{X}$ 并求其逆矩阵，从而验证教材中 $\\widehat{\\mathrm{Var}}(\\hat{\\beta}_0)$、$\\widehat{\\mathrm{Var}}(\\hat{\\beta}_1)$ 与两者协方差的公式；并解释为什么当 $\\bar{x} \\gt 0$ 时 $\\hat{\\beta}_0$ 与 $\\hat{\\beta}_1$ 呈<strong>负相关</strong>。</p>`,
      hint: `$\\boldsymbol{X}'\\boldsymbol{X} = \\begin{pmatrix} n & \\sum x_i \\\\ \\sum x_i & \\sum x_i^2 \\end{pmatrix}$，利用行列式 $n\\sum x_i^2 - (\\sum x_i)^2 = n\\sum(x_i - \\bar{x})^2$。`,
      answer: `<p><strong>推导：</strong>对 $2\\times 2$ 矩阵 $\\boldsymbol{X}'\\boldsymbol{X} = \\begin{pmatrix} n & n\\bar{x} \\\\ n\\bar{x} & \\sum x_i^2 \\end{pmatrix}$，其行列式为：</p>
<div class="math-display">$$\\det(\\boldsymbol{X}'\\boldsymbol{X}) = n\\sum x_i^2 - n^2\\bar{x}^2 = n\\sum_{i=1}^n (x_i - \\bar{x})^2$$</div>
<p>由 $2\\times 2$ 矩阵求逆公式得：</p>
<div class="math-display">$$(\\boldsymbol{X}'\\boldsymbol{X})^{-1} = \\frac{1}{n\\sum(x_i - \\bar{x})^2} \\begin{pmatrix} \\sum x_i^2 & -n\\bar{x} \\\\ -n\\bar{x} & n \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2} & \\frac{-\\bar{x}}{\\sum(x_i - \\bar{x})^2} \\\\ \\frac{-\\bar{x}}{\\sum(x_i - \\bar{x})^2} & \\frac{1}{\\sum(x_i - \\bar{x})^2} \\end{pmatrix}$$</div>
<p>乘以 $s^2$ 即得 $s_{\\hat{\\beta}_0}^2$ 与 $s_{\\hat{\\beta}_1}^2$。</p>
<p><strong>负相关的几何直观：</strong>回归线始终绕重心 $(\\bar{x}, \\bar{y})$ 旋转。当 $\\bar{x} \\gt 0$ 时，若因样本抽样波动使斜率 $\\hat{\\beta}_1$ 估计偏高，回归线在 $y$ 轴（$x=0$）处的截距 $\\hat{\\beta}_0 = \\bar{y} - \\hat{\\beta}_1\\bar{x}$ 就必须向下压低，故两者呈负相关。</p>`
    },
    {
      type: '公式分析',
      difficulty: '进阶',
      question: `<p>观察斜率标准误公式：</p>
<div class="math-display">$$s_{\\hat{\\beta}_1} = \\frac{s}{\\sqrt{\\sum (x_i - \\bar{x})^2}} = \\frac{s}{s_x \\sqrt{n - 1}}$$</div>
<p>（1）在实验设计中，若想将 $\\hat{\\beta}_1$ 的标准误缩小一半（使 $t$ 统计量翻倍），有哪些途径？<br>
（2）如果将所有自变量取值都扩大为原来的 10 倍（$x_i^* = 10 x_i$），$s_{\\hat{\\beta}_1}$ 会变为原来的几倍？这会改变斜率的 $t$ 统计量和显著性吗？</p>`,
      hint: `分子 $s$ 与 $y$ 同量纲，分母 $s_x$ 与 $x$ 同量纲；同时记住第 2 章中 $\\hat{\\beta}_1^*$ 也会缩小为 $1/10$！`,
      answer: `<p><strong>（1）缩小 $s_{\\hat{\\beta}_1}$ 的三条途径：</strong></p>
<ul>
  <li>增大样本量 $n$（需要把 $n-1$ 扩大到原来的 4 倍才能使标准误减半）；</li>
  <li>在允许范围内增大自变量 $x$ 的取值分布跨度（使 $s_x$ 翻倍）；</li>
  <li>控制无关噪声或改进测量精度以降低残差标准差 $s$。</li>
</ul>
<p><strong>（2）尺度缩放效应：</strong>若 $x_i^* = 10x_i$，则 $s_{x^*} = 10 s_x$ 而 $s$ 不变，故 $s_{\\hat{\\beta}_1^*} = \\frac{1}{10} s_{\\hat{\\beta}_1}$。但由于同时 $\\hat{\\beta}_1^* = \\frac{1}{10}\\hat{\\beta}_1$，两者的比值 $t = \\hat{\\beta}_1^* / s_{\\hat{\\beta}_1^*} = \\hat{\\beta}_1 / s_{\\hat{\\beta}_1}$ <strong>完全保持不变</strong>，单位换算不会改变统计显著性。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某简单线性回归用 $n = 32$ 个观测研究保费折扣率 $x$ 对续保率 $y$ 的影响，回归输出给出 $\\hat{\\beta}_1 = 0.85$，$s_{\\hat{\\beta}_1} = 0.20$。精算部门的理论基准假设是"折扣率每提高 1 单位，续保率恰好提高 1.25 单位"，即检验：</p>
<div class="math-display">$$H_0: \\beta_1 = 1.25 \\quad \\text{vs} \\quad H_1: \\beta_1 \\neq 1.25$$</div>
<p>已知 $t_{0.975, 30} = 2.042$，$t_{0.95, 30} = 1.697$。请计算检验统计量 $t$ 值，并在 $\\alpha = 0.05$ 水平下给出检验结论。如果只看软件默认输出的 "$p$ 值（检验 $\\beta_1 = 0$）"，为什么容易出错？</p>`,
      hint: `注意 $H_0$ 中的假设值 $c = 1.25$ 而不是 $0$！自由度为 $n - k - 1 = 32 - 1 - 1 = 30$。`,
      answer: `<p><strong>计算：</strong>自由度 $\\text{df} = 32 - 1 - 1 = 30$。代入非零原假设 $c = 1.25$ 的 $t$ 统计量公式：</p>
<div class="math-display">$$t = \\frac{\\hat{\\beta}_1 - c}{s_{\\hat{\\beta}_1}} = \\frac{0.85 - 1.25}{0.20} = \\frac{-0.40}{0.20} = -2.00$$</div>
<p><strong>检验结论：</strong>双侧检验 $|t| = 2.00 \\lt t_{0.975, 30} = 2.042$，因此在 $\\alpha = 0.05$ 水平下<strong>不能拒绝原假设 $H_0: \\beta_1 = 1.25$</strong>（注：若做单侧检验 $H_1: \\beta_1 \\lt 1.25$，因 $|-2.00| \\gt 1.697$ 则会拒绝）。</p>
<p><strong>常见陷阱：</strong>软件默认输出的 $t = 0.85/0.20 = 4.25$ 检验的是 $H_0: \\beta_1 = 0$，绝不能直接用于检验非零基准值 $c = 1.25$。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>在一个包含 $n = 28$ 个样本、$k = 3$ 个自变量的多元线性回归中，变量 $x_2$ 的回归系数为 $\\hat{\\beta}_2 = -1.5$，标准误为 $s_{\\hat{\\beta}_2} = 0.5$。请：<br>
（1）计算 $x_2$ 的 $t$ 统计量；<br>
（2）计算在控制 $x_1, x_3$ 后，$y$ 与 $x_2$ 的<strong>偏相关系数</strong> $r(y, x_2 \\mid x_1, x_3)$；<br>
（3）比较 $\\hat{\\beta}_2$ 的符号与偏相关系数的符号为何总是一致，且为什么即使 $y$ 与 $x_2$ 的简单相关系数为正，偏相关系数仍可能为负？</p>`,
      hint: `套用 $r(y, x_j \\mid \\text{others}) = \\frac{t(\\hat{\\beta}_j)}{\\sqrt{t(\\hat{\\beta}_j)^2 + n - (k+1)}}$。`,
      answer: `<p><strong>（1）$t$ 统计量：</strong>$t(\\hat{\\beta}_2) = \\frac{-1.5}{0.5} = -3.0$，残差自由度 $n - (k+1) = 28 - 4 = 24$。</p>
<p><strong>（2）偏相关系数：</strong></p>
<div class="math-display">$$r(y, x_2 \\mid x_1, x_3) = \\frac{-3.0}{\\sqrt{(-3.0)^2 + 24}} = \\frac{-3.0}{\\sqrt{33}} \\approx -0.5222$$</div>
<p><strong>（3）符号与混杂解释：</strong>由于分母恒为正且 $s_{\\hat{\\beta}_2} \\gt 0$，偏相关系数与 $t(\\hat{\\beta}_2)$ 及 $\\hat{\\beta}_2$ 必然同号。偏相关度量的是扣除 $x_1, x_3$ 线性影响后 $y$ 与 $x_2$ 各自残差之间的相关性；当 $x_1, x_3$ 作为强混杂因子时，边际相关与控制其他变量后的偏相关完全可以反向。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>比较截距标准误公式 $s_{\\hat{\\beta}_0}^2 = s^2\\left(\\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum(x_i - \\bar{x})^2}\\right)$：在什么情况下截距标准误会达到最小值 $s / \\sqrt{n}$？为什么在回归建模前将自变量中心化（令 $x_i^* = x_i - \\bar{x}$）有助于改善截距估计的解释性与精度？</p>`,
      hint: `观察分子中的 $\\bar{x}^2$ 项；$\\bar{x} = 0$ 时 $\\hat{\\beta}_0$ 的物理意义是什么？`,
      answer: `<p>当且仅当样本均值 $\\bar{x} = 0$ 时，$s_{\\hat{\\beta}_0}^2$ 取得最小值 $\\frac{s^2}{n}$，即 $s_{\\hat{\\beta}_0} = \\frac{s}{\\sqrt{n}}$。</p>
<p><strong>中心化的好处：</strong></p>
<ul>
  <li>此时截距 $\\hat{\\beta}_0 = \\bar{y}$ 代表在自变量取均值处 $Y$ 的条件期望，避免了 $x=0$ 处于严重外推区（例如"房屋面积为 0 时的价格"或"年份为公元 0 年"）导致截距无意义且标准误因巨大的 $\\bar{x}^2$ 项而急剧膨胀的问题。</li>
  <li>同时 $\\mathrm{Cov}(\\hat{\\beta}_0, \\hat{\\beta}_1) = 0$，截距估计与斜率估计彼此正交独立。</li>
</ul>`
    },
    {
      type: '综合应用',
      difficulty: '挑战',
      question: `<p>下表是某多元回归（$n = 45, k = 3$）的部分输出摘要，请找出并补全缺失的数值（保留合理小数位），并判断哪一个自变量对 $y$ 的偏相关最强：</p>
<table>
  <thead><tr><th>Variable</th><th>Estimate</th><th>Std. Error</th><th>t-value</th></tr></thead>
  <tbody>
    <tr><td>Intercept</td><td>12.40</td><td>3.10</td><td>( ? )</td></tr>
    <tr><td>$x_1$</td><td>( ? )</td><td>0.40</td><td>2.50</td></tr>
    <tr><td>$x_2$</td><td>-3.60</td><td>( ? )</td><td>-4.50</td></tr>
    <tr><td>$x_3$</td><td>0.90</td><td>0.60</td><td>( ? )</td></tr>
  </tbody>
</table>`,
      hint: `利用 $t = \\hat{\\beta}_j / s_{\\hat{\\beta}_j}$，且 $|t|$ 越大，偏相关 $|r|$ 越强。`,
      answer: `<p><strong>补全结果：</strong></p>
<ul>
  <li>Intercept：$t = 12.40 / 3.10 = \\mathbf{4.00}$。</li>
  <li>$x_1$：Estimate $= 2.50 \\times 0.40 = \\mathbf{1.00}$。</li>
  <li>$x_2$：Std. Error $= |-3.60 / (-4.50)| = \\mathbf{0.80}$。</li>
  <li>$x_3$：$t = 0.90 / 0.60 = \\mathbf{1.50}$。</li>
</ul>
<p><strong>偏相关强弱比较：</strong>由于 $n - k - 1 = 41$ 对三个变量都相同，偏相关绝对值 $|r| = \\frac{|t|}{\\sqrt{t^2 + 41}}$ 是 $|t|$ 的严格单调增函数。在三个自变量中，$x_2$ 的 $|t| = 4.50$ 最大，因此 $x_2$ 与 $y$ 的偏相关最强（$r = -4.5 / \\sqrt{20.25 + 41} \\approx -0.575$）。</p>`
    }
  ],

  4: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>假设模型中有 $k = 20$ 个预测变量，且全部变量实际上都与 $Y$ 无关（$H_0: \\beta_1 = \\dots = \\beta_{20} = 0$ 为真）。为什么不能通过"分别看这 20 个变量的 $t$ 检验 $p$ 值是否小于 $0.05$"来判断整体模型是否显著，而必须依赖整体 $F$ 检验？请量化说明前者的误判概率。</p>`,
      hint: `计算 20 次独立检验中"至少出现一次假阳性（Type I error）"的概率 $1 - (1 - \\alpha)^k$。`,
      answer: `<p>分别做 $k$ 次边际 $t$ 检验存在严重的<strong>多重检验（Multiple Testing）</strong>问题：</p>
<ul>
  <li>在原假设为真（且检验统计量近似独立）时，单次不犯第一类错误的概率为 $1 - 0.05 = 0.95$；</li>
  <li>20 次检验中<strong>至少有 1 个变量被错误判定为显著</strong>的概率高达 $1 - 0.95^{20} \\approx 64.15\\%$（期望出现 $20 \\times 0.05 = 1$ 个假显著变量）。</li>
</ul>
<p>整体 $F$ 检验将全部 $k$ 个斜率参数打包为一个联合假设，并按分子自由度 $k$ 进行校正，严格把整体第一类错误率控制在名义水平 $\\alpha$（如 $5\\%$）。</p>`
    },
    {
      type: '数学推导',
      difficulty: '进阶',
      question: `<p>从整体显著性检验公式 $F_{k, n-k-1} = \\frac{\\text{Regression SS}/k}{\\text{Error SS}/(n-k-1)}$ 出发，推导用 $R^2$ 表示的等价公式 $F_{k, n-k-1} = \\frac{n-k-1}{k} \\cdot \\frac{R^2}{1-R^2}$。并说明：为什么当 $n$ 非常大时，即便 $R^2$ 只有 $0.02$，整体 $F$ 统计量仍可能非常显著？</p>`,
      hint: `将分子分母同时除以 $SST$，并用 $R^2 = SSR/SST$ 与 $1 - R^2 = SSE/SST$ 替换。`,
      answer: `<p><strong>推导：</strong>将 $F$ 统计量分子分母同除以 $SST$：</p>
<div class="math-display">$$F_{k, n-k-1} = \\frac{(SSR/SST)/k}{(SSE/SST)/(n-k-1)} = \\frac{R^2 / k}{(1 - R^2)/(n-k-1)} = \\frac{n - k - 1}{k} \\cdot \\frac{R^2}{1 - R^2}$$</div>
<p><strong>大样本现象：</strong>由于 $F$ 统计量正比于残差自由度 $n - k - 1$，即使样本解释比例很微弱（$R^2 = 0.02$），若 $k = 5, n = 10{,}000$，则 $F \\approx \\frac{9994}{5} \\cdot \\frac{0.02}{0.98} \\approx 40.8$，远远超过临界值。这说明统计显著性受样本量放大，实际解释力仍需看 $R^2$。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知一个多元线性回归模型包含 $n = 50$ 个观测和 $k = 4$ 个自变量（含截距），其总平方和 $SST = 1000$，整体 $F$ 统计量为 $F = 22.5$。请反向求解：<br>
（1）模型的决定系数 $R^2$；<br>
（2）$SSR$、$SSE$ 以及残差标准误 $RSE$。</p>`,
      hint: `先代入 $F = \\frac{n-k-1}{k} \\cdot \\frac{R^2}{1-R^2}$ 解出 $R^2$。`,
      answer: `<p><strong>（1）求解 $R^2$：</strong>自由度为 $k = 4,\\ n - k - 1 = 45$。代入公式：</p>
<div class="math-display">$$22.5 = \\frac{45}{4} \\cdot \\frac{R^2}{1 - R^2} \\implies \\frac{R^2}{1 - R^2} = \\frac{22.5 \\times 4}{45} = 2 \\implies R^2 = \\frac{2}{3} \\approx 0.6667$$</div>
<p><strong>（2）求解平方和与 $RSE$：</strong></p>
<ul>
  <li>$SSR = R^2 \\cdot SST = \\frac{2000}{3} \\approx 666.67$。</li>
  <li>$SSE = SST - SSR = \\frac{1000}{3} \\approx 333.33$。</li>
  <li>$MSE = \\frac{SSE}{45} = \\frac{1000}{135} = \\frac{200}{27} \\approx 7.407$，故 $RSE = \\sqrt{7.407} \\approx 2.722$。</li>
</ul>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某研究用 $n = 60$ 个样本拟合含 $k = 6$ 个自变量（含截距）的<strong>全模型（Full Model）</strong>，测得 $R_F^2 = 0.78$；随后剔除其中 $q = 2$ 个变量得到<strong>受限模型（Restricted Model）</strong>，测得 $R_R^2 = 0.75$。已知临界值 $F_{0.95}(2, 53) = 3.17$。请：<br>
（1）计算嵌套比较的偏 $F$ 统计量（Partial F-test）；<br>
（2）在 $5\\%$ 显著性水平下，是否应该保留这 $2$ 个变量？</p>`,
      hint: `套用 $F_{q, n-k-1} = \\frac{(R_F^2 - R_R^2)/q}{(1 - R_F^2)/(n-k-1)}$，分母自由度是<strong>全模型</strong>的残差自由度 $n - k - 1 = 53$。`,
      answer: `<p><strong>（1）计算偏 $F$ 统计量：</strong>全模型残差自由度 $n - k - 1 = 60 - 6 - 1 = 53$，约束数 $q = 2$：</p>
<div class="math-display">$$F_{2, 53} = \\frac{(0.78 - 0.75)/2}{(1 - 0.78)/53} = \\frac{0.015}{0.22 / 53} = \\frac{0.015 \\times 53}{0.22} \\approx 3.614$$</div>
<p><strong>（2）检验结论：</strong>因为 $F = 3.614 \\gt F_{0.95}(2, 53) = 3.17$，在 $5\\%$ 显著性水平下<strong>拒绝原假设</strong>（$H_0$：被剔除的两个系数同时为 0），说明这两个变量作为一个整体对模型的提升是显著的，应当保留。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>为什么嵌套模型 $F$ 检验中的原假设若仅涉及<strong>单个参数</strong>（$q = 1$，例如 $H_0: \\beta_j = 0$），一定满足 $F_{1, n-k-1} = t_{n-k-1}^2$？在什么检验需求下，我们<strong>只能用 $t$ 检验而不能用 $F$ 检验</strong>？</p>`,
      hint: `考虑单侧备择假设（如 $H_1: \\beta_j \\gt 0$）以及统计量的方向信息。`,
      answer: `<p><strong>等价性说明：</strong>当 $q = 1$ 时，$F_{1, n-k-1} = \\frac{SSE_R - SSE_F}{MSE_F}$ 本质上是把第 $j$ 个变量正交投影后的残差平方和缩减量除以 $MSE_F$，数学上精确等于 $( \\hat{\\beta}_j / s_{\\hat{\\beta}_j} )^2 = t_{n-k-1}^2$（且平方后的 $t_{n-k-1}$ 分布恰为 $F_{1, n-k-1}$ 分布）。</p>
<p><strong>不可替代场景：</strong>$F$ 统计量只衡量平方差异，丢掉了系数符号信息，因此 $F$ 检验本质上是<strong>双侧检验</strong>（$H_1: \\beta_j \\neq 0$）。当你需要检验<strong>单侧备择假设</strong>（如 $H_1: \\beta_j \\gt 0$ 或 $H_1: \\beta_j \\lt 0$）时，必须使用保留符号的 $t$ 检验。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>在一次多元回归中，全模型的整体 $F$ 检验极其显著（$p \\lt 0.0001$），但所有 3 个自变量各自的 $t$ 检验 $p$ 值却全部大于 $0.30$。请解释这一看似矛盾的现象是如何产生的，并说明应如何利用嵌套 $F$ 检验进行验证。</p>`,
      hint: `三个变量合起来很有用，但单独剔除任何"一个"时另外两个都能顶替它——这是什么经典问题？`,
      answer: `<p><strong>成因（严重多重共线性）：</strong>当 $x_1, x_2, x_3$ 高度相关时，它们共同解释了 $Y$ 的大部分变异，因此整体 $F$ 检验极显著；然而在单个 $t$ 检验（本质上是剔除该变量、保留另外两个变量的 $q=1$ 嵌套 $F$ 检验）中，由于另外两个高度相关的变量已经包含了几乎全部信息，单独拿掉任意一个变量都不会使 $SSE$ 明显上升（等价地，每个系数的标准误 $s_{\\hat{\\beta}_j}$ 因共线性暴涨），从而所有单个 $t$ 检验都不显著。</p>
<p><strong>验证方法：</strong>可通过嵌套 $F$ 检验同时检验一组相关变量（如 $q = 2$ 或 $3$）是否联合显著，或者分别测试只保留其中一个代表变量与全模型的差异。</p>`
    },
    {
      type: '应用技巧',
      difficulty: '挑战',
      question: `<p>在三变量回归模型 $y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\beta_3 x_{i3} + \\varepsilon_i$ 中，精算师想检验两个自变量的边际效应是否完全相等，即原假设为 $H_0: \\beta_1 = \\beta_2$（对 $\\beta_3$ 不加限制）。如何将其转化为<strong>嵌套模型 $F$ 检验</strong>？此时的约束个数 $q$ 是多少？</p>`,
      hint: `将 $\\beta_1 = \\beta_2$ 代入原模型，合并同类项构造新的预测变量。`,
      answer: `<p><strong>构造方法：</strong>在 $H_0: \\beta_1 = \\beta_2$ 成立时，原模型化简为：</p>
<div class="math-display">$$y_i = \\beta_0 + \\beta_1(x_{i1} + x_{i2}) + \\beta_3 x_{i3} + \\varepsilon_i$$</div>
<p>因此，只需构造新变量 $z_i = x_{i1} + x_{i2}$，用 $y$ 对 $z$ 和 $x_3$ 做回归作为<strong>受限模型（Restricted Model）</strong>（参数个数 $k+1-1 = 3$），与原<strong>全模型</strong>（参数个数 $4$）做嵌套 $F$ 检验即可。</p>
<p><strong>约束数：</strong>$q = 1$（仅施加了一个线性等式约束 $\\beta_1 - \\beta_2 = 0$），检验统计量为 $F_{1, n-4} = \\frac{(SSE_R - SSE_F)/1}{SSE_F/(n-4)}$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>判断以下两组模型能否使用第 4 章的嵌套 $F$ 检验进行比较，并说明理由：<br>
（1）模型 A：$Y \\sim x_1 + x_2$；模型 B：$Y \\sim x_1 + x_3$。<br>
（2）模型 C：$Y \\sim x_1 + x_2$；模型 D：$\\ln Y \\sim x_1$。</p>`,
      hint: `嵌套 $F$ 检验要求：同一个响应变量（同一个尺度），且受限模型的参数空间必须是全模型的真子集。`,
      answer: `<p><strong>两组均不能使用嵌套 $F$ 检验：</strong></p>
<ul>
  <li><strong>（1）模型 A 与 B 非嵌套（Non-nested）：</strong>A 无法通过令 B 中某些参数为 0 得到，B 也无法通过约束 A 得到，两者的 $SSE_R - SSE_F$ 不具备卡方分解结构（比较非嵌套模型需用 AIC/BIC 或交叉验证）。</li>
  <li><strong>（2）模型 C 与 D 响应变量不同：</strong>$Y$ 与 $\\ln Y$ 的平方和不在同一量纲和尺度上，$SSE_D$ 与 $SSE_C$ 完全不可做差比较。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>在嵌套 $F$ 检验中，如果往全模型中加入的 $q$ 个新变量全部是真正无关的噪声（即 $H_0$ 为真），那么随着 $q$ 的设定正确，检验统计量 $F_{q, n-k-1}$ 的期望值大约是多少？为什么说每多解释 1 个自由度带来的 $SSE$ 减少量若只接近 1 倍的 $MSE_F$，就说明新变量没有实质贡献？</p>`,
      hint: `在 $H_0$ 下，分子 $(SSE_R - SSE_F)/q$ 与分母 $SSE_F/(n-k-1)$ 都是 $\\sigma^2$ 的无偏估计。`,
      answer: `<p>当 $H_0$ 为真且满足正态同方差假设时：</p>
<ul>
  <li>$(SSE_R - SSE_F)/\\sigma^2 \\sim \\chi^2_q$，其期望为 $q$，故分子均方 $\\mathbb{E}[(SSE_R - SSE_F)/q] = \\sigma^2$；</li>
  <li>分母 $MSE_F = SSE_F/(n-k-1)$ 的期望也为 $\\sigma^2$；</li>
  <li>对于 $F_{q, \\nu}$ 分布（$\\nu = n-k-1 \\gt 2$），其期望为 $\\frac{\\nu}{\\nu - 2} \\approx 1$。</li>
</ul>
<p>因此，即使新变量完全是随机噪声，它平均也能吃掉 $q \\cdot \\sigma^2$ 的残差平方和，对应 $F \\approx 1$。只有当新变量减少的均方远超 $\\sigma^2$（使 $F$ 明显大于临界值，通常远大于 1）时，才证明其提供了超越随机拟合的真实信号。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某模型在 $n = 100$ 个样本上有全模型 $k = 8$ 个变量（含截距），$R_F^2 = 0.720$。若同时再引入 $q = 3$ 个新特征（总计变为 $k' = 11$ 个自变量），$R^2$ 提高到了 $0.735$。已知 $F_{0.95}(3, 88) \\approx 2.71$。请问这 $3$ 个新特征是否显著改善了模型？并计算加入前后的 $F$ 统计量。</p>`,
      hint: `此时 $k' = 11$ 是更大的全模型，分母自由度为 $n - k' - 1 = 100 - 11 - 1 = 88$。`,
      answer: `<p><strong>计算：</strong>以含 11 个变量的模型为 Full Model（$R_F^2 = 0.735$，残差自由度 $100 - 11 - 1 = 88$），以含 8 个变量的模型为 Restricted Model（$R_R^2 = 0.720$，$q = 3$）：</p>
<div class="math-display">$$F_{3, 88} = \\frac{(0.735 - 0.720)/3}{(1 - 0.735)/88} = \\frac{0.005}{0.265 / 88} = \\frac{0.44}{0.265} \\approx 1.660$$</div>
<p><strong>结论：</strong>由于 $F = 1.660 \\lt F_{0.95}(3, 88) = 2.71$，不能拒绝原假设。虽然 $R^2$ 从 $0.720$ 涨到了 $0.735$，但这一提升在统计上<strong>并不显著</strong>，这 3 个新特征很可能是冗余的。</p>`
    }
  ],

  5: [
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>设帽子矩阵 $H = X(X'X)^{-1}X'$，残差生成矩阵 $M = I - H$。请证明：<br>
（1）$H$ 和 $M$ 都是对称幂等矩阵（$H'=H,\\ H^2=H$ 且 $M'=M,\\ M^2=M$），并且 $MH = 0$；<br>
（2）在经典假设 $\\mathrm{Var}(\\varepsilon) = \\sigma^2 I$ 下，证明残差向量满足 $\\mathrm{Var}(\\hat{\\varepsilon}) = M\\sigma^2$，从而单个残差方差为 $\\mathrm{Var}(\\hat{\\varepsilon}_i) = (1 - h_{ii})\\sigma^2$；<br>
（3）解释为什么高杠杆点（$h_{ii}$ 接近 1）的<strong>原始残差方差反而更小</strong>。</p>`,
      hint: `先验证 $\\hat{\\varepsilon} = My = M(X\\beta + \\varepsilon) = M\\varepsilon$（因为 $MX = 0$）。`,
      answer: `<p><strong>（1）对称幂等性：</strong></p>
<ul>
  <li>$H' = (X(X'X)^{-1}X')' = X((X'X)^{-1})'X' = X(X'X)^{-1}X' = H$；$H^2 = X(X'X)^{-1}(X'X)(X'X)^{-1}X' = H$。</li>
  <li>由此 $M' = I - H' = M$，$M^2 = (I - H)^2 = I - 2H + H^2 = I - H = M$，且 $MH = (I - H)H = H - H^2 = 0$。</li>
</ul>
<p><strong>（2）残差协方差：</strong>因 $MX = X - X(X'X)^{-1}(X'X) = 0$，故 $\\hat{\\varepsilon} = My = M\\varepsilon$。于是：</p>
<div class="math-display">$$\\mathrm{Var}(\\hat{\\varepsilon}) = M\\,\\mathrm{Var}(\\varepsilon)\\,M' = M(\\sigma^2 I)M = \\sigma^2 M^2 = \\sigma^2 (I - H)$$</div>
<p>取第 $i$ 个对角元素即得 $\\mathrm{Var}(\\hat{\\varepsilon}_i) = (1 - h_{ii})\\sigma^2$。</p>
<p><strong>（3）直觉解释：</strong>由 $\\hat{y}_i = \\sum_{j} h_{ij} y_j$ 可知 $h_{ii}$ 是观测 $y_i$ 对自身拟合值 $\\hat{y}_i$ 的权重。当 $h_{ii}$ 很大时，回归超平面被该点自身强力"拽"向 $y_i$，使得 $\\hat{y}_i$ 贴近 $y_i$，从而压扁了原始残差 $e_i$ 的波动幅度。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>证明含截距项（共 $k$ 个自变量、$k+1$ 个参数）的多元回归中：<br>
（1）所有观测的杠杆值之和等于模型参数个数：$\\sum_{i=1}^n h_{ii} = \\mathrm{tr}(H) = k + 1$；<br>
（2）在简单线性回归中，杠杆值公式为 $h_{ii} = \\frac{1}{n} + \\frac{(x_i - \\bar{x})^2}{\\sum_{j=1}^n (x_j - \\bar{x})^2}$，由此说明为什么 $\\frac{1}{n} \\le h_{ii} \\le 1$，并指出何时 $h_{ii} = \\frac{1}{n}$、何时 $h_{ii} \\to 1$。</p>`,
      hint: `（1）使用矩阵迹的循环性质 $\\mathrm{tr}(AB) = \\mathrm{tr}(BA)$；（2）注意 $(x_i - \\bar{x})^2 \\le \\sum_{j=1}^n (x_j - \\bar{x})^2$。`,
      answer: `<p><strong>（1）杠杆值之和：</strong>利用 $\\mathrm{tr}(AB) = \\mathrm{tr}(BA)$：</p>
<div class="math-display">$$\\sum_{i=1}^n h_{ii} = \\mathrm{tr}(H) = \\mathrm{tr}\\big(X(X'X)^{-1}X'\\big) = \\mathrm{tr}\\big((X'X)^{-1}X'X\\big) = \\mathrm{tr}(I_{k+1}) = k + 1$$</div>
<p><strong>（2）边界证明：</strong>由于 $\\frac{(x_i - \\bar{x})^2}{\\sum_{j=1}^n (x_j - \\bar{x})^2} \\ge 0$，显然 $h_{ii} \\ge \\frac{1}{n}$（当且仅当 $x_i = \\bar{x}$ 时取等号）。另一方面，由 $H^2 = H$ 且 $H$ 对称，有 $h_{ii} = \\sum_{j=1}^n h_{ij}^2 = h_{ii}^2 + \\sum_{j\\neq i} h_{ij}^2 \\ge h_{ii}^2$，故 $h_{ii} \\le 1$。当第 $i$ 个点在自变量空间中极端远离其余所有点（即其他点几乎重合而 $x_i$ 独自极大）时，$\\frac{(x_i - \\bar{x})^2}{\\sum (x_j - \\bar{x})^2} \\to 1 - \\frac{1}{n}$，从而 $h_{ii} \\to 1$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>请清晰区分 <strong>离群值（Outlier）</strong>、<strong>高杠杆点（High-leverage point）</strong> 与 <strong>强影响点（Influential point）</strong>，并分别构造或描述以下三种观测点的特征：<br>
（1）高杠杆但 Cook 距离不大；<br>
（2）低杠杆但标准化残差很大；<br>
（3）同时具备高杠杆与较大残差。</p>`,
      hint: `记住 Cook's distance $D_i = r_i^2 \\frac{h_{ii}}{(k+1)(1 - h_{ii})}$ 是"残差大小"和"杠杆水平"的乘积。`,
      answer: `<p><strong>概念区分：</strong>Outlier 指 $Y$ 值异常（标准化/学生化残差大）；High-leverage point 指 $X$ 取值异常远离中心（$h_{ii}$ 大）；Influential point 指剔除该点后拟合结果/系数发生剧烈改变的点（由 Cook's D 衡量）。</p>
<ul>
  <li><strong>（1）高杠杆、低 $D_i$：</strong>该点 $x_i$ 极端偏离 $\\bar{x}$（$h_{ii}$ 大），但它的 $y_i$ 恰好落在其余数据延伸出的回归直线上（$r_i \\approx 0$）。剔除它后回归线基本不动，所以不是强影响点。</li>
  <li><strong>（2）低杠杆、大 $r_i$：</strong>该点位于 $x_i \\approx \\bar{x}$ 附近（$h_{ii} \\approx 1/n$ 很小），但 $y_i$ 异常高或低。虽然是离群值，但它主要抬高残差标准误 $s$，对斜率 $\\hat{\\beta}_1$ 的牵引有限。</li>
  <li><strong>（3）高杠杆 + 大残差：</strong>这是最危险的<strong>强影响点</strong>——$r_i^2$ 与 $\\frac{h_{ii}}{1-h_{ii}}$ 同时很大，会极大地扭曲回归斜率（而且因为杠杆高，该点往往能把回归线拽向自己，导致原始残差看起来没那么大，必须靠 Cook's D 或学生化残差识别！）。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>比较标准化残差 $r_i = \\frac{\\hat{\\varepsilon}_i}{s\\sqrt{1-h_{ii}}}$ 与学生化残差（外部学生化残差）$r_i^* = \\frac{\\hat{\\varepsilon}_i}{s_{(i)}\\sqrt{1-h_{ii}}}$：<br>
（1）为何在极端离群值检测中，学生化残差 $r_i^*$ 比 $r_i$ 更敏感？<br>
（2）为什么 $r_i^*$ 的精确分布是 $t_{n-k-2}$ 而不是 $t_{n-k-1}$？</p>`,
      hint: `思考如果第 $i$ 个点是一个极端离群值，它会对全样本计算的 $s$ 产生什么"自我掩盖"效应？`,
      answer: `<p><strong>（1）$r_i^*$ 更敏感的原因（避免掩盖效应）：</strong>如果第 $i$ 个观测是极端离群值，全样本残差平方和 $SSE$ 会被这个大残差严重拉高，进而使分母 $s$ 膨胀，从而人为压低 $|r_i|$（即离群值"自我掩盖"）。而 $s_{(i)}$ 是<strong>剔除第 $i$ 个观测后</strong>重算的 RSE，完全不受该点污染，因此分母更小、$|r_i^*|$ 显著放大，更容易暴露离群值。</p>
<p><strong>（2）自由度为 $n - k - 2$ 的原因：</strong>$s_{(i)}$ 是在 $n - 1$ 个观测上拟合含 $k + 1$ 个参数的模型所得，其自由度为 $(n - 1) - (k + 1) = n - k - 2$，且分子 $\\hat{\\varepsilon}_i$ 与分母 $s_{(i)}$ 在正态假设下相互独立，故 $r_i^* \\sim t_{n-k-2}$。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某含 $k = 2$ 个自变量（含截距）的回归模型共有 $n = 30$ 个观测，全样本残差标准误 $s = 2.0$。第 12 号观测的杠杆值为 $h_{12,12} = 0.40$，原始残差 $\\hat{\\varepsilon}_{12} = 4.65$。请计算：<br>
（1）该观测的杠杆值是否超过平均杠杆值的 3 倍？<br>
（2）计算第 12 号观测的标准化残差 $r_{12}$ 与 Cook 距离 $D_{12}$，并判断其影响力。</p>`,
      hint: `平均杠杆值为 $(k+1)/n$；套用 $D_i = r_i^2 \\frac{h_{ii}}{(k+1)(1 - h_{ii})}$。`,
      answer: `<p><strong>（1）杠杆值判定：</strong>平均杠杆值 $= \\frac{k+1}{n} = \\frac{3}{30} = 0.10$。由于 $h_{12,12} = 0.40 \\gt 3 \\times 0.10 = 0.30$，该点属于<strong>高杠杆点</strong>。</p>
<p><strong>（2）标准化残差与 Cook 距离：</strong></p>
<div class="math-display">$$r_{12} = \\frac{4.65}{2.0 \\times \\sqrt{1 - 0.40}} = \\frac{4.65}{2.0 \\times 0.7746} \\approx 3.002$$</div>
<div class="math-display">$$D_{12} = (3.002)^2 \\cdot \\frac{0.40}{3 \\times (1 - 0.40)} \\approx 9.01 \\times \\frac{0.40}{1.80} \\approx 2.00$$</div>
<p><strong>判断：</strong>$|r_{12}| \\approx 3.0$ 说明它是显著离群值，且 $D_{12} \\approx 2.00$（远超通常关注的 $0.5$ 或 $1.0$ 阈值，亦大于 $F_{0.50}(3, 27) \\approx 0.81$），表明第 12 号观测是一个<strong>极强的影响点</strong>，必须重点核查数据准确性。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>为什么随着杠杆值 $h_{ii} \\to 1$，即使观测的标准化残差 $r_i$ 看似处于正常范围（例如 $r_i = 1.2$），其 Cook 距离 $D_i$ 依然可能非常巨大？</p>`,
      hint: `观察因子 $\\frac{h_{ii}}{1 - h_{ii}}$ 在 $h_{ii} \\to 1$ 时的极限行为。`,
      answer: `<p>在 Cook 距离公式 $D_i = r_i^2 \\frac{h_{ii}}{(k+1)(1 - h_{ii})}$ 中，几何倍率因子 $\\frac{h_{ii}}{1 - h_{ii}}$ 在 $h_{ii} \\to 1$ 时趋向于 $+\\infty$。例如当 $k=2$ 且 $h_{ii} = 0.96$ 时，即使 $r_i = 1.2$（在残差图上完全不起眼），仍有 $D_i = 1.44 \\times \\frac{0.96}{3 \\times 0.04} = 11.52$。</p>
<p>这反映出：当一个点在 $X$ 空间极其孤立时，回归线几乎必须强行穿过它，所以它的残差 $r_i$ 并不显得夸张，但一旦删去它，整条回归线的斜率会发生剧烈翻转。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>在一个含 $n = 50$ 个观测的多元回归中，将自变量 $x_1$ 对其余自变量回归得到的决定系数为 $R_1^2 = 0.9375$。请计算：<br>
（1）$x_1$ 的方差膨胀因子 $VIF_1$，判断是否属于严重共线性；<br>
（2）与 $x_1$ 和其余自变量完全正交（$R_1^2 = 0$）的理想情形相比，该共线性使 $\\hat{\\beta}_1$ 的标准误扩大了多少倍？置信区间宽度扩大了多少倍？</p>`,
      hint: `$VIF_j = (1 - R_j^2)^{-1}$，标准误公式中包含 $\\sqrt{VIF_j}$。`,
      answer: `<p><strong>（1）计算 VIF：</strong></p>
<div class="math-display">$$VIF_1 = \\frac{1}{1 - 0.9375} = \\frac{1}{0.0625} = 16$$</div>
<p>由于 $VIF_1 = 16 \\gt 10$，属于<strong>严重共线性</strong>。</p>
<p><strong>（2）对标准误与置信区间的影响：</strong>由 $s_{\\hat{\\beta}_1} = s\\frac{\\sqrt{VIF_1}}{s_{x_1}\\sqrt{n-1}}$ 可知，与正交情形（$VIF_1 = 1$）相比：</p>
<ul>
  <li>系数标准误扩大为原来的 $\\sqrt{16} = \\mathbf{4}$ 倍；</li>
  <li>对应的 $t$ 统计量缩小为原来的 $1/4$，极易出现"明明有用却检验不显著"的假阴性；</li>
  <li>置信区间宽度同样扩大为原来的 $\\mathbf{4}$ 倍（相当于样本量有效信息缩小为原来的 $1/16$）。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>存在严重多重共线性（但并非完全共线性，$X'X$ 仍可逆）时，以下说法哪些正确、哪些错误？<br>
（1）OLS 系数估计量 $\\hat{\\boldsymbol{\\beta}}$ 变成有偏估计量；<br>
（2）各系数的符号可能违背直觉，且在增加或删除少量样本后剧烈跳动；<br>
（3）在训练样本自变量联合分布内部（不外推）进行点预测 $\\hat{y}^*$ 时，预测精度通常会像单系数标准误那样灾难性恶化。</p>`,
      hint: `共线性主要影响 $(\\boldsymbol{X}'\\boldsymbol{X})^{-1}$ 沿相关方向的特征值（参数辨识精度），而非 $\\mathbb{E}[\\hat{\\boldsymbol{\\beta}}]$ 或列空间投影 $\\hat{\\boldsymbol{y}}$。`,
      answer: `<p><strong>（1）错误：</strong>只要矩阵 $\\boldsymbol{X}$ 列满秩且满足线性与零均值误差假设，OLS 估计量<strong>依然是无偏的</strong>（Gauss-Markov 定理仍成立），只是方差（标准误）变得非常巨大。</p>
<p><strong>（2）正确：</strong>方差极大意味着抽样波动很大，相邻样本下 $\\hat{\\beta}_1$ 和 $\\hat{\\beta}_2$ 可以剧烈一升一降、甚至符号反转，系数极不稳定。</p>
<p><strong>（3）错误：</strong>在样本自变量相关性结构保持不变的域内做预测时，某系数的高估会被共线变量的低估所抵消（$\\mathrm{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$ 呈强负相关），因此样本内拟合和域内预测 $\\hat{y}^*$ 往往依然较准确；真正灾难性恶化的是<strong>单个系数的推断</strong>以及<strong>破坏原有相关结构的外推预测</strong>。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么勘误表中指出：缓解共线性不能泛泛地说"引入新变量"，而应说"引入与现有变量<strong>正交</strong>的新变量有助于缓解共线性"？另外，如果随手往一个已经共线性的模型中再塞入一个与已有变量部分相关的正交/非正交变量，对原有变量的 $VIF_j$ 会产生什么影响？</p>`,
      hint: `思考 $R_j^2$ 是 $x_j$ 对<strong>其余所有自变量</strong>回归的 $R^2$；加入新变量会让其余变量的 $R_j^2$ 只增不减！`,
      answer: `<p><strong>1. 为何必须是正交变量：</strong>若新变量与现有变量高度相关，不仅不能缓解问题，还会进一步推高其他变量的 $R_j^2$（从而增大 $VIF_j$），使共线性雪上加霜。只有使用与现有变量正交的新变量（如通过主成分分析 PCA 或正交化变换构造的变量），才能在不恶化现有相关性结构的前提下提供独立信息，或替代共线组合以降低整体共线性。</p>
<p><strong>2. 注意陷阱：</strong>若仅仅在保留原有全部共线变量的基础上"额外追加"一个变量（哪怕正交），原有变量相互之间的 $R_j^2$ 也不会下降（正交时 $R_j^2$ 不变，非正交时 $R_j^2$ 反而上升），因此正交变量通常是通过<strong>替换或重构特征空间</strong>（如将 $x_1, x_2$ 变换为 $x_1+x_2$ 与 $x_1-x_2$）来消除共线，且代价是新变量往往更难直观解释。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '进阶',
      question: `<p>请解释为什么"高杠杆点可能诱发（induce）或掩盖（mask）共线性"？试各举一个直观例子说明这两种情况。</p>`,
      hint: `想象二维散点图 $(x_{i1}, x_{i2})$ 中，前 $n-1$ 个点围成一团或排成一条线，而第 $n$ 个点落在远离主群的位置。`,
      answer: `<p><strong>1. 诱发共线性（虚假相关性）：</strong>假设前 $n-1$ 个观测的 $(x_1, x_2)$ 均匀分布在一个圆盘内（完全不相关，$r \\approx 0$），但第 $n$ 个观测落在 $(100, 100)$ 处。计算全局样本相关系数时，这个极端高杠杆点会主导协方差与方差，使 $x_1$ 与 $x_2$ 呈现出极高的正相关性（$VIF$ 虚高），产生虚假共线性。</p>
<p><strong>2. 掩盖共线性：</strong>假设前 $n-1$ 个观测几乎严格落在直线 $x_2 = x_1$ 上（存在严重共线性），但第 $n$ 个观测落在远离直线的 $(100, -100)$ 处。这个高杠杆点会强行拉低全局相关系数和 $R_j^2$，使得全局 $VIF$ 看起来不大，从而掩盖了其余 $99\\%$ 样本中存在的严重共线性。</p>`
    }
  ],

  6: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>与 $k$-折交叉验证相比，简单的<strong>验证集方法（Validation Set Approach）</strong>将 $n$ 个样本随机切分为 $n_1$ 个训练样本和 $n_2 = n - n_1$ 个验证样本，通常存在哪两个核心缺陷？为什么即使样本量不算很小，它也容易"系统性高估真实测试 MSE"？</p>`,
      hint: `对比训练集大小 $n_1$（如 $0.5n$）与全量样本 $n$ 下学习曲线（Learning Curve）的差异。`,
      answer: `<p><strong>两大核心缺陷：</strong></p>
<ol>
  <li><strong>结果方差大、不稳定：</strong>验证集 MSE 强烈依赖于那一次随机切分的结果，换一个随机种子可能选出完全不同的最优模型。</li>
  <li><strong>高估测试误差：</strong>模型仅使用了部分数据（$n_1 \\lt n$，常为 $50\\%$ 或 $70\\%$）进行训练。统计模型在训练样本更少时估计方差更大、表现更差，因此用 $n_1$ 个样本训练出的模型在验证集上测得的 MSE，通常会<strong>高估</strong>将来用全部 $n$ 个样本重新训练后的真实测试 MSE。</li>
</ol>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>对于普通最小二乘（OLS）线性回归，LOOCV 有著名的解析快捷公式：</p>
<div class="math-display">$$CV_{(n)} = \\frac{1}{n}\\sum_{i=1}^n \\left(\\frac{e_i}{1 - h_{ii}}\\right)^2$$</div>
<p>其中 $e_i = y_i - \\hat{y}_i$ 为全样本拟合的第 $i$ 个残差，$h_{ii}$ 为杠杆值。请从直觉与极限行为两个角度解释为什么第 $i$ 个样本的留一预测误差 $y_i - \\hat{y}_{(i)}$ 恰好是 $\\frac{e_i}{1 - h_{ii}}$（即在 $e_i$ 基础上除以 $1 - h_{ii}$）？</p>`,
      hint: `回忆第 5 章中 $h_{ii}$ 是 $y_i$ 对 $\\hat{y}_i$ 的权重；当 $h_{ii}$ 越大时，把 $y_i$ 拿掉后拟合值会远离 $y_i$ 多少？`,
      answer: `<p><strong>直觉解释：</strong>在全样本 OLS 中，观测 $y_i$ 以权重 $h_{ii}$ 把拟合平面拉向自己，使得全样本残差 $e_i = y_i - \\hat{y}_i$ 比"不看 $y_i$ 时做出的客观预测误差" $e_{(i)} = y_i - \\hat{y}_{(i)}$ <strong>缩水了</strong>一个因子 $(1 - h_{ii})$。</p>
<p>事实上，借助矩阵 Sherman-Morrison 恒等式可严格证明 $\\hat{y}_i - \\hat{y}_{(i)} = h_{ii} e_{(i)}$，代回 $e_i = y_i - \\hat{y}_i = (y_i - \\hat{y}_{(i)}) - (\\hat{y}_i - \\hat{y}_{(i)}) = (1 - h_{ii}) e_{(i)}$，即得：</p>
<div class="math-display">$$y_i - \\hat{y}_{(i)} = \\frac{e_i}{1 - h_{ii}}$$</div>
<p><strong>极限直觉：</strong>当某点具有高杠杆（$h_{ii}$ 接近 1）时，全样本残差 $e_i$ 很小，但一旦把该点移入测试集、不让它参与拟合，留一预测误差 $\\frac{e_i}{1 - h_{ii}}$ 会被大幅放大，准确暴露出该点在样本外的脆弱性。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>一个仅含 $n = 4$ 个观测的简单线性回归模型（$k = 1$），全样本拟合后得到各观测的残差与杠杆值如下：</p>
<table>
  <thead><tr><th>观测 $i$</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead>
  <tbody>
    <tr><td>$e_i$</td><td>$1.2$</td><td>$-0.8$</td><td>$-1.0$</td><td>$0.6$</td></tr>
    <tr><td>$h_{ii}$</td><td>$0.25$</td><td>$0.20$</td><td>$0.75$</td><td>$0.80$</td></tr>
  </tbody>
</table>
<p>（1）先通过 $\\sum h_{ii}$ 检验该表杠杆值是否自洽；<br>
（2）分别计算训练 MSE、$PRESS$ 统计量与 $CV_{(4)}$；<br>
（3）比较第 1 个观测与第 4 个观测对训练 MSE 和对 $CV_{(4)}$ 贡献的逆转原因。</p>`,
      hint: `简单线性回归含截距有 $k+1 = 2$ 个参数，故 $\\sum h_{ii}$ 应等于 $2$。`,
      answer: `<p><strong>（1）杠杆值自洽检查：</strong>$\\sum_{i=1}^4 h_{ii} = 0.25 + 0.20 + 0.75 + 0.80 = 2.00 = k + 1$，完全自洽。</p>
<p><strong>（2）计算各项指标：</strong></p>
<ul>
  <li>训练 MSE $= \\frac{1}{4}(1.2^2 + (-0.8)^2 + (-1.0)^2 + 0.6^2) = \\frac{1.44 + 0.64 + 1.00 + 0.36}{4} = \\frac{3.44}{4} = \\mathbf{0.86}$。</li>
  <li>留一预测误差 $e_{(i)} = \\frac{e_i}{1 - h_{ii}}$ 分别为：$1.2/0.75 = 1.6$，$-0.8/0.80 = -1.0$，$-1.0/0.25 = -4.0$，$0.6/0.20 = 3.0$。</li>
  <li>$PRESS = 1.6^2 + (-1.0)^2 + (-4.0)^2 + 3.0^2 = 2.56 + 1.00 + 16.00 + 9.00 = \\mathbf{28.56}$。</li>
  <li>$CV_{(4)} = \\frac{28.56}{4} = \\mathbf{7.14}$。</li>
</ul>
<p><strong>（3）贡献逆转原因：</strong>第 4 点全样本残差最小（$0.6$），但在训练集中杠杆高达 $0.80$，剔除它后误差翻了 $5$ 倍变成 $3.0$（平方贡献 $9.0$），远高于第 1 点的 $2.56$。这说明训练 MSE 会严重掩盖高杠杆点处的过拟合。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>交叉验证中的折叠数 $k$（例如 $k = 5$、$k = 10$ 与 $k = n$ 的 LOOCV）本身存在一个经典的<strong>偏差-方差权衡（Bias-Variance Trade-off）</strong>。请解释：<br>
（1）为什么随着 $k$ 增大，CV 估计真实测试误差的<strong>偏差（Bias）会减小</strong>？<br>
（2）为什么反而是 $k = n$ 的 LOOCV 比 $k = 5$ 或 $10$ 具有<strong>更高的方差（Variance）</strong>？</p>`,
      hint: `思考两方面：（1）每次拟合使用的训练样本量 $(k-1)n/k$；（2）不同折训练出来的 $k$ 个模型之间的相关性！`,
      answer: `<p><strong>（1）$k$ 越大、偏差越小：</strong>$k$ 折交叉验证每次用 $\\frac{k-1}{k}n$ 个样本训练模型。当 $k = n$（LOOCV）时，每次用 $n-1$ 个样本训练，几乎与全量样本 $n$ 完全一致，因此对测试 MSE 的高估（偏差）最小；而 $k = 5$ 时只用 $80\\%$ 样本训练，偏差略高于 LOOCV。</p>
<p><strong>（2）LOOCV 方差更大的原因：</strong>LOOCV 对 $n$ 个几乎完全相同的训练集（任意两份训练集都共享 $n - 2$ 个相同样本）分别拟合模型，因此这 $n$ 个测试误差估计之间高度<strong>正相关</strong>。在统计学中，许多高度正相关变量的平均值的方差远大于低相关变量（如 $k = 5$ 或 $10$ 各折重叠较小）的平均值方差，故实践中常优先推荐 5 折或 10 折 CV。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>公式 $CV_{(n)} = \\frac{1}{n}\\sum_{i=1}^n \\left(\\frac{e_i}{1 - h_{ii}}\\right)^2$ 极大降低了计算成本，但它能否直接用于以下模型？请逐一判断：<br>
（1）多项式回归（如 $y = \\beta_0 + \\beta_1 x + \\beta_2 x^2 + \\varepsilon$）；<br>
（2）逻辑回归（Logistic Regression）或决策树（Decision Tree）。</p>`,
      hint: `多项式回归对参数 $\\boldsymbol{\\beta}$ 而言是不是线性模型？`,
      answer: `<p><strong>（1）多项式回归可以使用：</strong>尽管自变量出现了 $x^2$，但它对参数 $\\boldsymbol{\\beta}$ 仍是线性最小二乘模型（只需把 $[1, x, x^2]$ 放入设计矩阵 $X$ 即可构造 $H$），因此解析快捷公式<strong>完全适用</strong>。</p>
<p><strong>（2）逻辑回归和决策树不能使用：</strong>两者的参数/分裂结构均没有线性投影矩阵 $H$ 的封闭解，必须实际重拟合 $n$ 次（或改用 $k$-fold CV，常用 $k=5$ 或 $10$）。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>某分析师在做 10-fold CV 前，先用<strong>全部样本</strong>做了一次特征筛选（挑出与 $Y$ 相关性最高的 5 个自变量）或全样本标准化，然后对选出的这 5 个变量做 10-fold CV 来评估模型误差。请问这样算出来的 CV 误差为什么会产生严重的<strong>乐观偏差（数据泄漏 / Data Leakage）</strong>？正确的做法是什么？</p>`,
      hint: `验证折（held-out fold）的数据信息如果参与了任何监督筛选或参数估计，它就不再是独立的样本外测试集。`,
      answer: `<p><strong>错误原因（数据泄漏）：</strong>在全量数据上筛选特征时，每一折中本应"完全不可见"的验证集已经参与了决定哪些特征留下来——哪怕 $Y$ 与所有特征独立，全样本相关性最大的 5 个特征也恰好是与测试折噪声匹配度较高的特征。因此交叉验证只评估了后半段拟合，<strong>严重低估了真实样本外测试误差</strong>。</p>
<p><strong>正确做法：</strong>所有的监督筛选、降维（如 PCA/PLS）及标准化参数（均值与标准差）<strong>都必须在每一折的训练集内部独立完成</strong>，然后将该折学到的筛选规则/缩放参数直接应用到对应的验证折上。</p>`
    },
    {
      type: '数学推导',
      difficulty: '进阶',
      question: `<p>基于 $PRESS$ 统计量，常用预测决定系数定义为 $R^2_{\\text{pred}} = 1 - \\frac{PRESS}{SST}$。请解释为什么普通训练 $R^2$ 永远满足 $0 \\le R^2 \\le 1$（含截距时），而 $R^2_{\\text{pred}}$ 却<strong>完全可能小于 0</strong>？当 $R^2_{\\text{pred}} \\lt 0$ 时意味着什么？</p>`,
      hint: `把 $PRESS$ 与直接用样本均值 $\\bar{y}$ 预测（对应 $SST$）做对比。`,
      answer: `<p>在样本内，含截距的 OLS 拟合至少能令所有斜率为 0（此时 $\\hat{y}_i = \\bar{y}$，$SSE = SST$），因此 $SSE \\le SST$ 必然成立，$R^2 \\ge 0$。</p>
<p>但在留一交叉验证中，模型是用其余 $n-1$ 个样本拟合再去预测样本外的 $y_i$。如果模型严重过拟合（或存在极端高杠杆噪声点），留一预测误差可能非常巨大，导致 $PRESS = \\sum (y_i - \\hat{y}_{(i)})^2 \\gt SST = \\sum (y_i - \\bar{y})^2$，从而出现 $R^2_{\\text{pred}} \\lt 0$。</p>
<p><strong>含义：</strong>该复杂模型在样本外预测上的表现甚至<strong>不如最简单地直接用均值 $\\bar{y}$ 去猜</strong>，是一个强烈的过拟合信号。</p>`
    },
    {
      type: '边界分析',
      difficulty: '挑战',
      question: `<p>如果在回归模型中纳入了一个分类虚拟变量（dummy variable），而该类别在全部数据中<strong>仅出现了 1 次</strong>（例如第 $m$ 行观测独享该哑变量，取值 1，其余行均为 0）。此时该观测的杠杆值 $h_{mm}$ 等于多少？LOOCV 解析公式 $\\left(\\frac{e_m}{1 - h_{mm}}\\right)^2$ 会发生什么？</p>`,
      hint: `回归线会精确穿过这个独享类别的观测点（$e_m = 0$），同时矩阵少掉这一行后会发生什么？`,
      answer: `<p>由于该哑变量仅在第 $m$ 行非零，OLS 只需调整该哑变量的系数就可以完美拟合 $y_m$（$\\hat{y}_m = y_m$，故 $e_m = 0$），同时该观测的杠杆值为 $h_{mm} = \\mathbf{1}$。</p>
<p><strong>LOOCV 失效原因：</strong>公式中出现 $0 / 0$ 未定式。从本质上看，若从数据中删去第 $m$ 行，其余 $n-1$ 行中该哑变量全为 $0$，导致设计矩阵 $X_{(-m)}$ 不再列满秩，留一模型<strong>根本无法估计该哑变量的系数</strong>，也就无法预测第 $m$ 行。</p>`
    },
    {
      type: '场景判断',
      difficulty: '进阶',
      question: `<p>某精算团队有 $n = 1{,}000$ 条记录，需要对三种非 OLS 模型（随机森林、梯度提升树、神经网络）的超参数组合（共 20 组）进行调优比较。请对比 <strong>Validation Set</strong>、<strong>10-fold CV</strong> 和 <strong>LOOCV</strong> 在计算次数与评估稳定性上的优劣，并推荐合适方案。</p>`,
      hint: `分别计算需要重新训练模型的总次数：Validation Set 是 $20 \\times 1$，10-fold 是 $20 \\times 10$，LOOCV 是 $20 \\times 1000$。`,
      answer: `<p><strong>对比分析：</strong></p>
<ul>
  <li><strong>Validation Set：</strong>仅需训练 $20$ 次，速度最快，但因只用单一子集训练和验证，结果方差大，调参容易选错。</li>
  <li><strong>LOOCV：</strong>由于非 OLS 模型无法使用杠杆值快捷公式，需要训练 $20 \\times 1{,}000 = 20{,}000$ 次模型，计算代价极高，且误差估计方差高于 10-fold CV。</li>
  <li><strong>10-fold CV（推荐）：</strong>仅需训练 $20 \\times 10 = 200$ 次，兼顾了极低偏差、较低方差与可控的算力开销，是此类非线性模型超参数调优的工业标准选择。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在测试集（Validation Set）评估中，如果发现模型 A 的测试集 $MSE$ 为 $12.5$，测试集样本数 $n_2 = 200$，那么测试集的预测误差平方和 $SSPE$ 是多少？为什么在实际比较同一测试集上的两个模型时，最小化 $MSE$ 与最小化 $SSPE$ 等价，但在不同样本量测试集间比较时只能用 $MSE$（或 $RMSE$）？</p>`,
      hint: `$MSE = SSPE / n_2$。`,
      answer: `<p>$SSPE = n_2 \\cdot MSE = 200 \\times 12.5 = \\mathbf{2{,}500}$。</p>
<p><strong>比较规则：</strong>同一验证集上 $n_2$ 固定，$MSE$ 与 $SSPE$ 仅差常数倍数 $1/n_2$，排序完全一致；但跨不同验证集或不同折数的评估时，$n_2$ 不同会导致 $SSPE$ 随测试集规模机械增大，只有取平均后的 $MSE$（或同量纲的 $RMSE = \\sqrt{MSE}$）才具有可比性。</p>`
    }
  ],

  7: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>设共有 $k = 20$ 个候选预测变量，比较 <strong>最优子集选择（Best Subset Selection）</strong>、<strong>向前逐步（Forward Stepwise）</strong> 与 <strong>向后逐步（Backward Stepwise）</strong>：<br>
（1）三者各自最多需要拟合多少个模型？<br>
（2）当样本量 $n = 15 \\lt k = 20$ 时，为什么不能使用向后逐步法，而向前逐步法却可以？</p>`,
      hint: `最优子集需遍历 $2^k$；逐步法每一步在剩余变量中试探，共 $1 + \\frac{k(k+1)}{2}$ 个模型。`,
      answer: `<p><strong>（1）模型拟合数量：</strong></p>
<ul>
  <li><strong>最优子集选择：</strong>共需拟合 $2^{20} = 1{,}048{,}576$ 个模型（计算量随 $k$ 指数爆炸）。</li>
  <li><strong>向前 / 向后逐步选择：</strong>第 0 步 1 个，之后每步拟合 $k, k-1, \\dots, 1$ 个，总共只需 $1 + \\frac{20 \\times 21}{2} = \\mathbf{211}$ 个模型。</li>
</ul>
<p><strong>（2）$n \\lt k$ 时的限制：</strong>向后逐步法必须从包含全部 $k$ 个变量的<strong>全模型</strong>起步，但当 $n = 15 \\lt k = 20$ 时，OLS 无法在 $n \\lt k + 1$ 的样本下给出全模型的唯一解（$X'X$ 奇异，残差为 0）；而向前逐步法从零变量起步，只需在每一步确保加入后的变量数远小于 $n$ 即可顺利筛选。</p>`
    },
    {
      type: '模型分析',
      difficulty: '挑战',
      question: `<p>为什么向前逐步法（Forward Stepwise）和向后逐步法（Backward Stepwise）都不保证能找到全局最优的 $d$ 变量子集？请构造一个 $k = 3$ 个变量的场景，说明<strong>向前逐步法在 $d = 2$ 时可能错过全局最优的 2 变量模型</strong>。</p>`,
      hint: `想象 $x_1$ 单独看是最强的单变量，但 $x_2$ 与 $x_3$ 联合起来（互补关系）能完美解释 $Y$！`,
      answer: `<p>逐步法是<strong>贪心算法（greedy algorithm）</strong>，每一步只做局部最优选择且一旦入选/剔除就不能反悔。</p>
<p><strong>反例构造：</strong>假设真实关系是 $Y = x_2 - x_3 + \\varepsilon$，其中 $x_2$ 与 $x_3$ 高度正相关（使单独看 $x_2$ 或 $x_3$ 时，彼此几乎相互抵消而边际相关性很弱），同时 $x_1$ 与 $Y$ 有中等程度的相关性。于是：</p>
<ul>
  <li>第 1 步向前选择会优先挑中单变量最佳的 $x_1$；</li>
  <li>第 2 步只能从 $\\{x_1, x_2\\}$ 和 $\\{x_1, x_3\\}$ 中挑选，从而<strong>错过真正的最优 2 变量组合 $\\{x_2, x_3\\}$</strong>。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>教材列举了逐步选择法的 5 个主要缺陷，其中包括"<strong>模型真实显著性水平高于用作增减准则的 $t$ 检验显著性水平</strong>"以及"Data snooping（数据窥探）"。请解释为什么经过逐步筛选后直接看最终模型的 OLS 输出 $p$ 值和 $t$ 统计量是极具误导性的？</p>`,
      hint: `同一个数据集既用来"挑选最能拟合的少数变量"，又用来"做显著性检验"，相当于先看靶子再画圈。`,
      answer: `<p>当逐步法在大量候选变量中反复挑选能使 $RSS$ 下降最多（即 $|t|$ 最大）的变量时，本质上是在同一份数据上做了大量多重假设检验并专门挑出表面上最显著的结果。</p>
<p>因此：</p>
<ul>
  <li><strong>名义 $p$ 值严重偏低：</strong>即使把 0.05 作为进入阈值，整个筛选流程最终放进纯噪声变量的实际假阳性概率（真实显著性水平）远高于 0.05；</li>
  <li><strong>系数高估与标准误低估：</strong>最终输出表中的 $t$ 统计量、$p$ 值和 $R^2$ 均被数据窥探虚高美化（选择后推断偏差）。验证逐步法选出的模型必须依赖独立测试集或包含筛选步骤在内的交叉验证。</li>
</ul>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>某研究共有 $n = 100$ 个观测、$k = 5$ 个候选预测变量，全模型（$d = 5$，含截距共 $6$ 个参数）的残差平方和 $RSS_5 = 940$，从而全模型残差方差估计 $s^2 = \\frac{940}{100 - 5 - 1} = 10$。总平方和 $TSS = 3000$。下表给出不同规模最优子集的 $RSS_d$：</p>
<table>
  <thead><tr><th>自变量数 $d$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5 (全模型)</th></tr></thead>
  <tbody>
    <tr><td>$RSS_d$</td><td>1400</td><td>1020</td><td>965</td><td>950</td><td>940</td></tr>
  </tbody>
</table>
<p>请分别计算各子集的：(1) Frees 版 Mallows' $C_p = \\frac{RSS_d}{s^2} - n + 2p$；(2) $AIC = n\\ln(RSS_d/n) + 2p$；(3) $BIC = n\\ln(RSS_d/n) + p\\ln n$；(4) Adjusted $R^2$。（其中 $p = d + 1$，$\\ln 100 \\approx 4.605$）。并比较各个准则选出的最优 $d$。</p>`,
      hint: `注意 $C_p$、$AIC$、$BIC$ 越小越好，Adjusted $R^2$ 越大越好；同时记得 $p = d + 1$。`,
      answer: `<p>逐项计算（$\\ln(RSS_d/100)$ 依次为 $\\ln 14 \\approx 2.6391,\\ \\ln 10.2 \\approx 2.3224,\\ \\ln 9.65 \\approx 2.2670,\\ \\ln 9.5 \\approx 2.2513,\\ \\ln 9.4 \\approx 2.2407$）：</p>
<table>
  <thead><tr><th>$d$ ($p=d+1$)</th><th>$C_p$</th><th>$AIC$</th><th>$BIC$</th><th>$\\text{Adj } R^2 = 1 - \\frac{RSS_d/(99-d)}{3000/99}$</th></tr></thead>
  <tbody>
    <tr><td>$d=1\\ (p=2)$</td><td>$140 - 100 + 4 = 44.0$</td><td>$263.91 + 4 = 267.91$</td><td>$263.91 + 9.21 = 273.12$</td><td>$1 - 14.286/30.303 = 0.5286$</td></tr>
    <tr><td>$d=2\\ (p=3)$</td><td>$102 - 100 + 6 = 8.0$</td><td>$232.24 + 6 = 238.24$</td><td>$232.24 + 13.82 = 246.06$</td><td>$1 - 10.515/30.303 = 0.6530$</td></tr>
    <tr><td>$d=3\\ (p=4)$</td><td>$96.5 - 100 + 8 = \\mathbf{4.5}$</td><td>$226.70 + 8 = \\mathbf{234.70}$</td><td>$226.70 + 18.42 = \\mathbf{245.12}$</td><td>$1 - 10.052/30.303 = 0.6683$</td></tr>
    <tr><td>$d=4\\ (p=5)$</td><td>$95.0 - 100 + 10 = 5.0$</td><td>$225.13 + 10 = 235.13$</td><td>$225.13 + 23.03 = 248.16$</td><td>$1 - 10.000/30.303 = \\mathbf{0.6700}$</td></tr>
    <tr><td>$d=5\\ (p=6)$</td><td>$94.0 - 100 + 12 = 6.0$</td><td>$224.07 + 12 = 236.07$</td><td>$224.07 + 27.63 = 251.70$</td><td>$1 - 10.000/30.303 = 0.6700$</td></tr>
  </tbody>
</table>
<p><strong>注（精确核对 BIC $d=2$ vs $d=3$）：</strong>$n\\ln(9.65) - n\\ln(10.2) = 100 \\times (-0.05543) = -5.543$，而多一个参数惩罚增加 $\\ln 100 = 4.605$，因此 $BIC(d=3) = 245.12 \\lt BIC(d=2) = 246.06$！本题中 $C_p$、$AIC$、$BIC$ 一致选中 $d = 3$，而惩罚最轻的 $\\text{Adj } R^2$ 一直升至 $d = 4, 5$（并列 0.6700）。若 $n$ 更大（如 $n=500$）且 $\\Delta RSS$ 更小时，BIC 往往会比 AIC 选出更小的 $d$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在模型选择准则中，为什么教科书常称 Mallows' $C_p$ 在正态线性模型下几乎与 $AIC$ 等价，而与 $BIC$ 不同？并请证明 Frees 形式 $C_p = \\frac{RSS_d}{s^2} - n + 2p$（其中 $p = d + 1$）与 ISLR 形式 $C_p^{\\text{ISLR}} = \\frac{1}{n}(RSS_d + 2d\\,s^2)$ 对任何候选模型的排序<strong>完全一致</strong>。</p>`,
      hint: `把 $C_p^{\\text{ISLR}}$ 用 $p - 1$ 替换 $d$，并把 $C_p$ 乘以 $\\frac{s^2}{n}$ 对比两者的差值是否为仅依赖 $n, s^2$ 的常数。`,
      answer: `<p><strong>1. 排序等价证明：</strong></p>
<div class="math-display">$$C_p^{\\text{ISLR}} = \\frac{1}{n}(RSS_d + 2(p-1)s^2) = \\frac{s^2}{n}\\left(\\frac{RSS_d}{s^2} + 2p - 2\\right) = \\frac{s^2}{n}\\big(C_p + n - 2\\big)$$</div>
<p>因为全模型方差估计 $s^2 \\gt 0$ 与样本量 $n$ 对所有候选子集都是同一固定常数，所以 $C_p^{\\text{ISLR}}$ 是 Frees 版 $C_p$ 的严格正线性仿射变换，两者的模型排名完全一致（顺便可知：当子集无偏时 $\\mathbb{E}[RSS_d] \\approx (n - p)\\sigma^2$，代入 Frees 版得 $C_p \\approx (n - p) - n + 2p = p$，这也是检查 $C_p$ 接近 $p$ 的经典判据）。</p>
<p><strong>2. 与 AIC / BIC 关系：</strong>当固定使用全模型 $s^2$ 时，$AIC_{\\text{ISLR}} = \\frac{1}{n s^2}(RSS_d + 2d\\,s^2)$ 与 $C_p^{\\text{ISLR}}$ 仅相差 $1/s^2$ 倍；而 $BIC$ 的惩罚系数为 $\\ln n$，当 $n \\ge 8$ 时 $\\ln n \\gt 2$，对参数复杂度惩罚显著重于 $C_p$ 和 $AIC$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>假定在含 $d$ 个自变量的模型中再加入第 $d+1$ 个变量，新模型的均方误差 $MSE_{d+1} = \\frac{RSS_{d+1}}{n - d - 2}$。请证明：<br>
（1）<strong>Adjusted $R^2$ 严格增大</strong>的充要条件是新加入变量的单个检验统计量满足 $|t| \\gt 1$（即 $F_{1, n-d-2} \\gt 1$）；<br>
（2）<strong>Frees 版 $C_p$ 减小</strong>的充要条件是 $F_{1, n-d-2} \\gt 2 \\cdot \\frac{s^2}{MSE_{d+1}}$（近似要求 $|t| \\gt \\sqrt{2} \\approx 1.414$）。<br>
由此说明为什么 Adjusted $R^2$ 往往倾向于选出包含冗余变量的过大模型。</p>`,
      hint: `利用关系式 $F_{1, n-d-2} = \\frac{RSS_d - RSS_{d+1}}{RSS_{d+1}/(n-d-2)} = t^2$，写出 $RSS_d$ 与 $RSS_{d+1}$ 的关系。`,
      answer: `<p><strong>（1）Adjusted $R^2$ 增大的条件：</strong>$\\text{Adj } R^2 = 1 - \\frac{MSE_d}{TSS/(n-1)}$，故 $\\text{Adj } R^2$ 增大等价于 $MSE_{d+1} \\lt MSE_d$，即：</p>
<div class="math-display">$$\\frac{RSS_{d+1}}{n-d-2} \\lt \\frac{RSS_d}{n-d-1} \\iff (n-d-1)RSS_{d+1} \\lt (n-d-2)RSS_d$$</div>
<p>移项得 $RSS_d - RSS_{d+1} \\gt \\frac{RSS_{d+1}}{n-d-2} = MSE_{d+1}$，两边同除 $MSE_{d+1}$ 即得 $t^2 = F_{1, n-d-2} \\gt 1$，也就是 $|t| \\gt 1$。</p>
<p><strong>（2）$C_p$ 减小的条件：</strong>$C_{p, d+1} \\lt C_{p, d}$ 等价于 $\\frac{RSS_{d+1} - RSS_d}{s^2} + 2 \\lt 0$，即 $RSS_d - RSS_{d+1} \\gt 2 s^2$，因此要求 $t^2 \\gt 2\\frac{s^2}{MSE_{d+1}} \\approx 2$（$|t| \\gt \\sqrt{2}$）。</p>
<p><strong>结论：</strong>$|t| \\gt 1$ 的门槛过低（对应双侧 $p$ 值高达约 $0.32$），所以最大化 Adjusted $R^2$ 很容易将不少统计不显著的噪声变量纳入模型。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>如果数据集样本量为 $n = 5$，请比较 $AIC$ 与 $BIC$ 对模型复杂度的惩罚力度，哪个更严格？若 $n = 10{,}000$ 呢？进一步从统计渐近理论角度说明：为什么在真实模型位于候选集合内时，一般认为 <strong>BIC 具有选模一致性（consistency），而 AIC 更侧重样本外预测最优</strong>？</p>`,
      hint: `比较 $2$ 与 $\\ln n$ 的大小关系；临界点是 $n = e^2 \\approx 7.39$。`,
      answer: `<p><strong>惩罚力度比较：</strong></p>
<ul>
  <li>当 $n = 5$ 时，$\\ln 5 \\approx 1.609 \\lt 2$，此时<strong>AIC 比 BIC 更严格</strong>（实际中极小样本很少如此使用）。</li>
  <li>当 $n \\ge 8$（如 $n = 10{,}000$，$\\ln n \\approx 9.21$）时，$\\ln n \\gt 2$，<strong>BIC 比 AIC 更严格</strong>，倾向于选出变量更少的简约模型。</li>
</ul>
<p><strong>理论性质差异：</strong>当 $n \\to \\infty$ 时，BIC 的参数惩罚项 $p\\ln n$ 随 $n$ 发散，能把所有多余的假变量以概率 1 排除出模型（选出真实简约模型，即模型选择一致性）；而 AIC 的惩罚恒为 $2p$，允许保留少量微小效应变量以换取某些复杂真实结构下更低的预测 MSE。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么在 Mallows' $C_p = \\frac{RSS_d}{s^2} - n + 2p$ 中，分母的残差方差 $s^2$ 必须固定采用<strong>全模型</strong>（包含所有 $k$ 个自变量）的 MSE，而不能对每个大小 $d$ 的子集分别用它自己的 $MSE_d$？</p>`,
      hint: `如果把 $s^2$ 换成 $MSE_d = RSS_d/(n - p)$，代数上 $RSS_d / s^2$ 会退化成什么？`,
      answer: `<p>如果将分母 $s^2$ 替换为子集自身的 $MSE_d = \\frac{RSS_d}{n-p}$，则 $\\frac{RSS_d}{MSE_d} = n - p$，代入后 $C_p$ 会退化为 $(n - p) - n + 2p = p$，<strong>完全丢失了拟合误差信息 $RSS_d$</strong>！此外，只有全模型（包含所有相关预测变量）才能避免因遗漏重要变量导致的向上偏误，从而为真实误差方差 $\\sigma^2$ 提供一个相对无偏的基准标尺。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>在 $n = 200$ 的回归问题中，通过最大似然估计拟合两个（不一定嵌套的）正态线性模型：Model 1 有 $p_1 = 4$ 个参数（含截距，不含 $\\sigma^2$），对数似然 $\\ln L_1 = -320.0$；Model 2 有 $p_2 = 7$ 个参数，对数似然 $\\ln L_2 = -315.5$。请分别计算两模型的 $AIC$ 与 $BIC$（注：$\\ln 200 \\approx 5.298$），并解释为什么 <strong>AIC 与 BIC 给出了相反的选择建议</strong>？</p>`,
      hint: `使用完整似然形式 $AIC = -2\\ln L + 2p$，$BIC = -2\\ln L + p\\ln n$；注意若两者都把 $\\sigma^2$ 计入参数数，则 $p_1, p_2$ 同加 1，差值完全不变！`,
      answer: `<p><strong>计算对比：</strong>从 Model 1 到 Model 2，增加了 $\\Delta p = 7 - 4 = 3$ 个参数，而两倍对数似然增加了 $2(\\ln L_2 - \\ln L_1) = 2 \\times 4.5 = 9.0$。</p>
<ul>
  <li><strong>AIC：</strong>$AIC_1 = 640 + 8 = 648.0$；$AIC_2 = 631 + 14 = \\mathbf{645.0}$。由于 $2\\Delta \\ln L = 9.0 \\gt 2\\Delta p = 6.0$，<strong>AIC 选择 Model 2</strong>。</li>
  <li><strong>BIC：</strong>$BIC_1 = 640 + 4 \\times 5.298 = \\mathbf{661.19}$；$BIC_2 = 631 + 7 \\times 5.298 = 668.09$。由于 $2\\Delta \\ln L = 9.0 \\lt \\Delta p \\ln n = 15.89$，<strong>BIC 选择更简约的 Model 1</strong>。</li>
</ul>
<p><strong>原因：</strong>新增 3 个参数使 $2\\ln L$ 提高了 $9.0$，刚好跨过 AIC 的 $6.0$ 门槛，但远未达到 BIC 要求的 $15.89$ 门槛。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在比较以下三类子集评价方法时：<strong>（A）训练集 $R^2$；（B）$C_p$/AIC/BIC/Adjusted $R^2$；（C）交叉验证（CV）</strong>。请说明它们在评估不同规模（不同 $d$）的子集模型时的核心思路有何本质区别？什么时候（B）与（C）可能给出明显不同结果？</p>`,
      hint: `（A）只看训练拟合；（B）通过数学惩罚公式间接地对训练误差加惩罚以估计测试误差；（C）直接把样本分成训练与验证去测样本外误差。`,
      answer: `<p><strong>核心思路区别：</strong></p>
<ul>
  <li><strong>训练集 $R^2$：</strong>完全不惩罚模型复杂度，只能在同一 $d$ 内挑最小 $RSS_d$，无法跨不同 $d$ 比较，否则永远选中全模型。</li>
  <li><strong>信息准则与调整指标（$C_p$/AIC/BIC/Adj $R^2$）：</strong>在训练误差基础上加上关于参数个数 $p$ 的显式惩罚，作为测试误差的解析近似，计算极快但依赖线性正态等假设（如须能明确定义自由度 $p$）。</li>
  <li><strong>交叉验证（CV）：</strong>不依赖对真实自由度或 $\\sigma^2$ 的假设，直接利用样本外预测衡量泛化误差，适用于几乎所有模型（包括树模型、收缩参数 $\\lambda$ 选择等）。当模型存在严重异方差、非正态或 $k \\ge n$ 无法估计全模型 $s^2$ 时，CV 比 $C_p$/AIC 更可靠。</li>
</ul>`
    }
  ],

  8: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>从约束优化的角度解释：为什么在相同预算约束 $s$ 下，<strong>Lasso（$\\sum_{j=1}^k |\\beta_j| \\le s$）</strong>能够将部分系数精确压缩为 $0$（实现特征选择），而 <strong>岭回归（Ridge，$\\sum_{j=1}^k \\beta_j^2 \\le s$）</strong>几乎永远不会把任何系数压缩到恰好为 $0$？</p>`,
      hint: `画一个二维平面 $(\\beta_1, \\beta_2)$，对比椭圆等高线（SSE）与菱形（L1 约束）和圆形（L2 约束）的切点位置。`,
      answer: `<p>在二维参数空间中，SSE 的等值线是以 OLS 解 $\\hat{\\boldsymbol{\\beta}}^{\\text{OLS}}$ 为中心的一组同心椭圆；最优点出现在椭圆首次触碰到约束边界的地方：</p>
<ul>
  <li><strong>Lasso 的约束域 $\\sum |\\beta_j| \\le s$ 是菱形（高维下为交叉多面体）：</strong>它在坐标轴上存在尖锐的<strong>顶点（角点）</strong>，椭圆等值线在收缩时极易在坐标轴顶点处率先与菱形相交，而在这些顶点处至少有一个系数恰好等于 $0$。</li>
  <li><strong>Ridge 的约束域 $\\sum \\beta_j^2 \\le s$ 是光滑的圆形（高维超球面）：</strong>边界处处光滑没有尖角，椭圆与圆的切点一般落在象限内部，几乎不可能恰好落在坐标轴上，因此 Ridge 只会按比例把系数往 0 收缩但保留所有变量。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>使用岭回归（Ridge）和 Lasso 回归之前<strong>必须对所有预测变量进行标准化</strong>，而普通最小二乘（OLS）却不需要。请从惩罚项的形式出发，解释如果不标准化会导致什么具体偏差？另外，为什么<strong>截距项 $\\beta_0$ 绝对不能被放进惩罚项中</strong>？</p>`,
      hint: `（1）假设 $x_1$ 的单位从"米"改成"毫米"（数值放大 1000 倍），对应的系数 $\\beta_1$ 会缩小为 $1/1000$，它的平方 $\\beta_1^2$ 会怎么变？（2）若 $\\beta_0$ 也受惩罚，把 $Y$ 整体加 100 会怎样？`,
      answer: `<p><strong>1. 必须标准化的原因：</strong>在 OLS 中，将 $x_1$ 放大 $c$ 倍仅使其系数变为 $\\hat{\\beta}_1 / c$，$x_1 \\hat{\\beta}_1$ 保持完全不变（尺度等变性）。但在 Ridge/Lasso 中，惩罚项 $\\lambda \\sum \\beta_j^2$ 或 $\\lambda \\sum |\\beta_j|$ 直接加在系数大小上：如果某变量以"毫米"而非"公里"度量，其系数 $\\beta_j$ 数值天然极小，于是受到的惩罚微乎其微，反之量纲大的特征会受到不公平的重罚。标准化使所有特征方差齐一（均等于 1），确保惩罚与单位选择无关。</p>
<p><strong>2. 截距项 $\\beta_0$ 不参与惩罚的原因：</strong>$\\beta_0$ 反映的是当标准化后的自变量均为均值时的响应水平 $\\bar{y}$。若惩罚 $\\beta_0$，则会导致预测结果依赖 $Y$ 的零点平移（比如气温用摄氏度还是华氏度将得出截然不同的拟合），破坏了基本的平移不变性。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>考虑简单线性回归数据：$n = 5$，已中心化使 $\\bar{x} = 0,\\ \\bar{y} = 0$，且 $\\sum x_i^2 = 10$，$\\sum x_i y_i = 6$。</p>
<ol>
  <li>求普通最小二乘（OLS）估计 $\\hat{\\beta}_1^{\\text{OLS}}$；</li>
  <li>当惩罚参数 $\\lambda = 5$ 时，分别利用简单线性回归的<strong>岭回归解</strong>与 <strong>Lasso 软阈值解</strong>求 $\\hat{\\beta}_1^{\\text{Ridge}}$ 和 $\\hat{\\beta}_1^{\\text{Lasso}}$；</li>
  <li>对于 Lasso，当 $\\lambda$ 增大到多少及以上时，$\\hat{\\beta}_1^{\\text{Lasso}}$ 会恰好变为 $0$？</li>
</ol>`,
      hint: `因为 $\\bar{x} = 0, \\bar{y} = 0$，公式大大简化：Ridge 为 $\\frac{\\sum x_i y_i}{\\sum x_i^2 + \\lambda}$（注意看清教材公式中 $\\lambda$ 是否乘在 $\\sum x_i^2$ 里！），Lasso 判定条件为 $|\\sum(x_i-\\bar{x})(y_i-\\bar{y})| \\le 0.5\\lambda$。`,
      answer: `<p><strong>（1）OLS 解：</strong>$\\hat{\\beta}_1^{\\text{OLS}} = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{6}{10} = \\mathbf{0.60}$。</p>
<p><strong>（2）$\\lambda = 5$ 时的解：</strong>代入教材第 8 章公式（此时 $\\sum x_i = \\sum y_i = 0$）：</p>
<ul>
  <li><strong>Ridge：</strong>$\\hat{\\beta}_1^{\\text{Ridge}} = \\frac{n\\sum x_i y_i}{n(\\sum x_i^2 + \\lambda)} = \\frac{6}{10 + 5} = \\frac{6}{15} = \\mathbf{0.40}$。</li>
  <li><strong>Lasso：</strong>因为 $\\sum(x_i - \\bar{x})(y_i - \\bar{y}) = 6 \\gt 0.5\\lambda = 2.5$，套用第一分支：
  <div class="math-display">$$\\hat{\\beta}_1^{\\text{Lasso}} = \\frac{\\sum x_i y_i - 0.5\\lambda}{\\sum x_i^2} = \\frac{6 - 2.5}{10} = \\mathbf{0.35}$$</div></li>
</ul>
<p><strong>（3）Lasso 置零临界值：</strong>当 $0.5\\lambda \\ge |\\sum x_i y_i| = 6$，即 $\\lambda \\ge \\mathbf{12}$ 时，$\\hat{\\beta}_1^{\\text{Lasso}} = 0$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>从贝叶斯（Bayesian）最大后验估计（MAP）的视角解释：为什么正态先验 $\\beta_j \\stackrel{\\text{i.i.d.}}{\\sim} N(0, \\tau^2)$ 对应岭回归，而双指数（Laplace）先验 $p(\\beta_j) = \\frac{1}{2b}\\exp(-|\\beta_j|/b)$ 对应 Lasso？两者先验分布形态的差异如何直观解释特征稀疏性？</p>`,
      hint: `对正态分布与双指数分布的对数先验密度 $\\ln p(\\beta_j)$ 取负号，再结合 $x=0$ 处的尖峰形状思考。`,
      answer: `<p>在正态噪声似然下，最大化后验概率 $L(\\boldsymbol{\\beta})\\prod p(\\beta_j)$ 等价于最小化 $-2\\ln L(\\boldsymbol{\\beta}) - 2\\sum \\ln p(\\beta_j)$：</p>
<ul>
  <li><strong>正态先验：</strong>$-\\ln p(\\beta_j) \\propto \\frac{\\beta_j^2}{2\\tau^2}$，对应 L2 惩罚 $\\lambda \\sum \\beta_j^2$（Ridge）；</li>
  <li><strong>拉普拉斯先验：</strong>$-\\ln p(\\beta_j) \\propto \\frac{|\\beta_j|}{b}$，对应 L1 惩罚 $\\lambda \\sum |\\beta_j|$（Lasso）。</li>
</ul>
<p><strong>形态直觉：</strong>相比光滑钟形的正态先验，拉普拉斯分布在 $\\beta_j = 0$ 处有一个极高的<strong>尖峰</strong>（认为大量系数应该精确等于 0），同时尾部比正态更厚（允许少数真正重要的系数保持较大的非零值）。</p>`
    },
    {
      type: '模型对比',
      difficulty: '挑战',
      question: `<p>假如数据集中有两个高度正相关的预测变量 $x_1 \\approx x_2$，它们都对响应 $Y$ 有正向预测作用。分别使用 <strong>Ridge</strong> 和 <strong>Lasso</strong> 拟合时，这两个变量的估计系数通常会表现出什么不同的行为？</p>`,
      hint: `思考如果把总效应 $\\beta_1 + \\beta_2 = 10$ 分配成 $(5, 5)$ 还是 $(10, 0)$，哪个能使 $\\beta_1^2 + \\beta_2^2$ 更小？哪个能使 $|\\beta_1| + |\\beta_2|$ 更小？`,
      answer: `<p>设 $\\beta_1 + \\beta_2 = C \\gt 0$：</p>
<ul>
  <li><strong>Ridge 行为（均匀分摊）：</strong>要最小化 $\\beta_1^2 + \\beta_2^2$，根据均值不等式在 $\\beta_1 = \\beta_2 = C/2$ 时取得唯一最小值，因此 Ridge 会给强相关变量分配<strong>大小相近的收缩系数</strong>（分组效应）。</li>
  <li><strong>Lasso 行为（随机挑一弃一）：</strong>在 $\\beta_1, \\beta_2 \\ge 0$ 时，$(C, 0)$、$(C/2, C/2)$ 与 $(0, C)$ 的 L1 惩罚 $|\\beta_1| + |\\beta_2| = C$ 完全相等。在微小的样本扰动下，Lasso 往往只选中其中一个变量（如 $\\hat{\\beta}_1 \\approx C$）而将另一个直接设为 $0$，导致选出的具体代表变量不太稳定。</li>
</ul>`
    },
    {
      type: '方法对比',
      difficulty: '挑战',
      question: `<p>主成分回归（PCR）与偏最小二乘（PLS）都是降维回归方法，请比较两者核心机制的差异，并构造一个具体的场景解释：<strong>为什么有时 PCR 保留了前 2 个方差最大的主成分，对 $Y$ 的预测效果依然很差，而 PLS 却表现良好？</strong></p>`,
      hint: `PCR 找主成分时看没看 $Y$？如果 $X$ 中变化剧烈的方向与 $Y$ 无关、而真正决定 $Y$ 的方向恰好是 $X$ 中方差极小的方向呢？`,
      answer: `<p><strong>核心机制差异：</strong></p>
<ul>
  <li><strong>PCR 是无监督降维：</strong>构造主成分 $Z_1, Z_2, \\dots$ 时完全不使用 $Y$ 的信息，仅按最大化 $X$ 的方差排序。</li>
  <li><strong>PLS 是有监督降维：</strong>在构造新方向 $Z_1$ 时直接利用 $Y$ 对各个 $X_j$ 回归的斜率作为权重，优先锁定既能概括 $X$ 变化、又与 $Y$ 高度相关的方向（后续正交残差步骤同理）。</li>
</ul>
<p><strong>PCR 失效场景：</strong>若 $X_1, X_2$ 方差极大但完全是与 $Y$ 无关的噪声（例如仪器背景漂移），而微小波动的特征 $X_3$ 才是决定 $Y$ 的真信号，则 PCR 前几个主成分全被 $X_1, X_2$ 占据从而彻底丢失 $X_3$；而 PLS 在第一主成分 $Z_1$ 中就会立即赋予 $X_3$ 较高权重，从而用更少的成分获得优异预测。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>很多人误以为"PCR 只保留 $M \\lt k$ 个主成分，因此它起到了和 Lasso 一样的特征选择（丢弃多余原始变量）作用"。请纠正这一误解，并对比 PCR 与 Lasso 在模型<strong>可解释性</strong>上的差异。</p>`,
      hint: `每个主成分 $Z_m = \\sum_{j=1}^k \\phi_{jm} X_j$ 里通常包含多少个原始变量？`,
      answer: `<p><strong>误解澄清：</strong>PCR <strong>并没有做特征选择</strong>。因为每个保留下来的主成分 $Z_m = \\sum_{j=1}^k \\phi_{jm} X_j$ 一般是<strong>所有 $k$ 个原始特征</strong>的非零线性组合，预测新样本时依然需要采集并代入全部 $k$ 个原始变量。</p>
<p><strong>可解释性对比：</strong>Lasso 直接把不重要变量的系数置零，最终模型只保留少数可解释的原始变量；而 PCR 将所有变量混合进抽象的正交主成分中，虽然减少了拟合的回归自由度（$M \\lt k$）并降低了方差，但单个原始变量的边际意义变得晦涩。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>追踪正则化参数 $\\lambda$ 从 $0$ 逐渐增大到 $+\\infty$ 的过程：（1）在 Ridge 与 Lasso 中，训练误差（Training MSE）、模型方差（Variance）和模型偏差（Bias）分别呈怎样的单调变化趋势？（2）如何确定最优的 $\\lambda$？</p>`,
      hint: `$\\lambda = 0$ 退化为无约束 OLS；$\\lambda \\to \\infty$ 所有斜率收缩至 0（截距模型 $\\hat{y} = \\bar{y}$）。`,
      answer: `<p><strong>（1）随 $\\lambda$ 增大：</strong></p>
<ul>
  <li><strong>训练 MSE：</strong>单调增大（因为约束越来越紧，最优目标只能逐渐向均线 $\\hat{y} = \\bar{y}$ 退缩）。</li>
  <li><strong>方差（Variance）：</strong>单调减小（模型越来越不敏感于训练样本扰动，$\\lambda \\to \\infty$ 时方差接近最小）。</li>
  <li><strong>偏差（Bias）：</strong>单调增大（斜率被人为压向 0，系统性偏离真实非零斜率）。</li>
</ul>
<p>因此测试 MSE 通常随 $\\lambda$ 先降后升（呈 U 形）。</p>
<p><strong>（2）选择方法：</strong>工程与考纲中最标准的方法是通过 <strong>交叉验证（$k$-fold CV）</strong> 遍历一系列 $\\lambda$ 网格，选取使验证误差最小（或 1-SE 准则下最简约）的 $\\lambda$。</p>`
    },
    {
      type: '数学分析',
      difficulty: '挑战',
      question: `<p>当特征数大于样本数（$k \\gt n$，维度灾难）时，普通最小二乘解 $(X'X)^{-1}X'y$ 因 $X'X$ 不可逆而彻底崩溃。请从矩阵代数角度说明：为什么 <strong>岭回归解析解 $\\hat{\\boldsymbol{\\beta}}^{\\text{Ridge}} = (X'X + \\lambda I)^{-1}X'y$</strong>（暂不计截距或已中心化）在任意 $\\lambda \\gt 0$ 下都保证存在且唯一？</p>`,
      hint: `$X'X$ 至少是半正定矩阵（所有特征值 $\\ge 0$），加上 $\\lambda I$ 后所有特征值变成了多少？`,
      answer: `<p>对于任意实矩阵 $X$，矩阵 $X'X$ 必然对称且<strong>半正定（positive semi-definite）</strong>，即其特征值满足 $\\mu_j \\ge 0$（当 $k \\gt n$ 时至少有 $k - n$ 个特征值为 0，故不可逆）。</p>
<p>一旦加上 $\\lambda I$（$\\lambda \\gt 0$），矩阵 $X'X + \\lambda I$ 的每一个特征值都变成了 $\\mu_j + \\lambda \\ge \\lambda \\gt 0$，成为严格<strong>正定矩阵（positive definite）</strong>，行列式严格大于 0，因此 $(X'X + \\lambda I)^{-1}$ 必然存在，岭回归解总是唯一存在。</p>`
    },
    {
      type: '场景判断',
      difficulty: '进阶',
      question: `<p>假设真实模型有 50 个候选特征：在情境 A 中，<strong>只有 3 个特征真正有效</strong>，其余 47 个全是纯噪声；在情境 B 中，<strong>全部 50 个特征都对 $Y$ 有微小但真实的正负贡献</strong>（稠密信号）。请比较 <strong>Ridge、Lasso 和 PCR</strong> 在这两种情境下的预期表现。</p>`,
      hint: `稀疏真信号 vs 稠密真信号：谁能把无关噪声清零？谁能把分散在大量弱特征里的信息保留下来？`,
      answer: `<p><strong>情境 A（稀疏真实信号）：Lasso 最优。</strong>Lasso 的 L1 惩罚可以把大量纯噪声变量精确设为 0，既大幅降低方差又避免引入过多收缩偏差；而 Ridge 和 PCR 会保留所有 47 个噪声特征的微小系数，拖累表现。</p>
<p><strong>情境 B（稠密真实信号）：Ridge 或 PCR 通常优于 Lasso。</strong>因为全部 50 个特征都在起作用，Lasso 强行把很多小系数设为 0 会损失大量累计信号、增大偏差；而 Ridge 均匀平滑收缩所有系数、PCR 综合提取主方向方差，更适合稠密结构（尤其当这些稠密特征彼此还高度相关时）。</p>`
    }
  ],

  9: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在给定特征值 $x^*$ 处，线性回归既可以给出<strong>均值响应 $\\mathbb{E}[Y \\mid X = x^*]$ 的置信区间（CI）</strong>，也可以给出<strong>单个未来观测 $Y_{\\text{new}}$ 的预测区间（PI）</strong>。请说明两者各自包含的误差来源，并解释为什么在实际保险精算定价与理赔准备金预估中不能混用两者？</p>`,
      hint: `CI 针对的是总体回归线的位置（均值），PI 针对的是未来某一个具体保单的实际发生额（均值 + 个体随机扰动 $\\varepsilon^*$）。`,
      answer: `<p><strong>误差来源对比：</strong></p>
<ul>
  <li><strong>置信区间（CI）：</strong>仅包含第 1 类误差——模型参数 $(\\hat{\\beta}_0, \\hat{\\beta}_1)$ 估计的不确定性，旨在框住真实条件期望线 $\\beta_0 + \\beta_1 x^*$。</li>
  <li><strong>预测区间（PI）：</strong>同时包含第 1 类误差（参数估计不确定性）和第 2 类误差（单个未来观测自带的不可约随机误差 $\\varepsilon^*$，方差为 $\\sigma^2$）。</li>
</ul>
<p><strong>混用后果：</strong>若需要评估某一个客户未来一年的实际理赔额风险波动（或设定个人保单止损范围），误用狭窄的 CI 会严重低估个体波动风险，导致覆盖率远远达不到名义 $95\\%$；反之，若评估大量同质保单的平均期望赔付水平，应使用 CI。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知一个简单线性回归模型基于 $n = 27$ 个样本拟合得到：$\\hat{y} = 10 + 2x$，残差标准误 $s = 3.0$，样本均值 $\\bar{x} = 5$，离差平方和 $\\sum_{i=1}^{27}(x_i - \\bar{x})^2 = 100$。查表得 $t_{0.975, 25} = 2.060$。请计算：<br>
（1）在 $x^* = 5$（即样本中心）处的 $95\\%$ 置信区间和 $95\\%$ 预测区间；<br>
（2）在 $x^* = 15$ 处的 $95\\%$ 预测区间，并比较两个位置处预测区间宽度的差异。</p>`,
      hint: `自由度为 $n - 2 = 25$。分别代入 CI 公式中的 $\\sqrt{\\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}}$ 与 PI 公式中多出的 "$1 +$"。`,
      answer: `<p><strong>（1）在 $x^* = 5$ 处：</strong>点预测 $\\hat{y}^* = 10 + 2(5) = 20$，且 $(x^* - \\bar{x})^2 = 0$：</p>
<ul>
  <li><strong>95% CI：</strong>$20 \\pm 2.060 \\times 3.0 \\sqrt{\\frac{1}{27} + 0} = 20 \\pm 6.18 \\times 0.1925 = 20 \\pm 1.19 = \\mathbf{[18.81,\\ 21.19]}$（宽度 $2.38$）。</li>
  <li><strong>95% PI：</strong>$20 \\pm 2.060 \\times 3.0 \\sqrt{1 + \\frac{1}{27}} = 20 \\pm 6.18 \\times 1.0184 = 20 \\pm 6.29 = \\mathbf{[13.71,\\ 26.29]}$（宽度 $12.59$）。</li>
</ul>
<p><strong>（2）在 $x^* = 15$ 处：</strong>点预测 $\\hat{y}^* = 10 + 2(15) = 40$，且 $\\frac{(15 - 5)^2}{100} = 1$：</p>
<div class="math-display">$$\\text{95\\% PI}:\\quad 40 \\pm 2.060 \\times 3.0 \\sqrt{1 + \\frac{1}{27} + 1} = 40 \\pm 6.18 \\times \\sqrt{2.037} = 40 \\pm 8.82 = \\mathbf{[31.18,\\ 48.82]}$$</div>
<p>当 $x^*$ 远离 $\\bar{x}$ 时，由于斜率估计误差随 $(x^* - \\bar{x})$ 线性放大，预测区间明显变宽（半宽从 $6.29$ 增至 $8.82$）。</p>`
    },
    {
      type: '数学分析',
      difficulty: '挑战',
      question: `<p>令样本量 $n \\to \\infty$（同时 $\\sum (x_i - \\bar{x})^2 \\to \\infty$ 且 $s \\to \\sigma$），请写出在固定 $x^*$ 处，<strong>置信区间（CI）的宽度</strong>与<strong>预测区间（PI）的宽度</strong>各自收敛到什么极限？这揭示了什么本质规律？</p>`,
      hint: `观察 $1/n$ 与 $\\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}$ 在 $n \\to \\infty$ 时的极限。`,
      answer: `<p>当 $n \\to \\infty$ 时，$t_{1-\\alpha/2, n-k-1} \\to z_{1-\\alpha/2}$，$s \\to \\sigma$，且参数估计项 $\\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2} \\to 0$：</p>
<ul>
  <li><strong>CI 宽度收敛至 $0$：</strong>即 $2 z_{1-\\alpha/2}\\sigma \\cdot 0 = 0$。无穷多样本可以完全消除参数估计的不确定性，把真实期望回归线锁定到无穷精确。</li>
  <li><strong>PI 宽度收敛至非零常数 $2 z_{1-\\alpha/2}\\sigma$：</strong>根号内仍保留不可约误差的 "$1$"。即使已经精确知道真实参数 $\\beta_0, \\beta_1$，未来单个新观测自身仍服从 $N(\\beta_0 + \\beta_1 x^*, \\sigma^2)$，因此预测区间永远不可能缩成一个点。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>解释为什么简单线性回归的置信带和预测带在平面图上呈现<strong>两端张开的喇叭形（双曲线边界）</strong>，而在 $x^* = \\bar{x}$ 处最窄？这与<strong>外推（Extrapolation）风险</strong>有什么关系？</p>`,
      hint: `把预测点的标准误写成杠杆表达形式 $\\sqrt{\\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}}$。`,
      answer: `<p>由于所有估计的回归线必定经过样本中心 $(\\bar{x}, \\bar{y})$，仅仅因为斜率 $\\hat{\\beta}_1$ 存在抽样误差，回归线就会围绕 $(\\bar{x}, \\bar{y})$ 发生角度摆动：离重心 $\\bar{x}$ 越远，相同角度摆动导致的垂直偏差 $|\\hat{y}^* - \\mathbb{E}[Y\\mid x^*]|$ 就越大（呈 $(x^* - \\bar{x})^2$ 增长）。</p>
<p><strong>外推风险：</strong>不仅是因为公式中的 $(x^* - \\bar{x})^2$ 使区间急剧放宽，更危险的是在样本范围之外，真实关系是否为线性本身已无法由训练数据验证。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>证明：对于样本内（或新的）特征点 $x^*$，令其广义杠杆值记为 $h^* = \\frac{1}{n} + \\frac{(x^* - \\bar{x})^2}{\\sum(x_i - \\bar{x})^2}$（多元回归中为 $h^* = \\boldsymbol{x}^{*'}(\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{x}^*$），直接由估计值公式 $\\hat{y}^* = \\bar{y} + \\hat{\\beta}_1(x^* - \\bar{x})$ 推导其方差 $\\mathrm{Var}(\\hat{y}^*) = \\sigma^2 h^*$，并据此说明预测误差 $Y_{\\text{new}} - \\hat{y}^*$ 的方差为何等于 $\\sigma^2(1 + h^*)$。</p>`,
      hint: `利用第 3 章结论：$\\bar{y}$ 与 $\\hat{\\beta}_1$ 独立（或协方差为 0）！然后利用 $Y_{\\text{new}}$ 独立于训练集。`,
      answer: `<p><strong>推导：</strong>将 $\\hat{y}^* = \\bar{y} + \\hat{\\beta}_1(x^* - \\bar{x})$ 中两项做分解。由于 $\\bar{y} = \\frac{1}{n}\\sum y_i$ 与 $\\hat{\\beta}_1 = \\sum w_i y_i$（其中 $\\sum w_i = 0$）满足 $\\mathrm{Cov}(\\bar{y}, \\hat{\\beta}_1) = \\frac{\\sigma^2}{n}\\sum w_i = 0$，故两项不相关：</p>
<div class="math-display">$$\\mathrm{Var}(\\hat{y}^*) = \\mathrm{Var}(\\bar{y}) + (x^* - \\bar{x})^2\\mathrm{Var}(\\hat{\\beta}_1) = \\frac{\\sigma^2}{n} + \\frac{(x^* - \\bar{x})^2\\sigma^2}{\\sum(x_i - \\bar{x})^2} = \\sigma^2 h^*$$</div>
<p>进而对于独立的未来观测 $Y_{\\text{new}} = \\beta_0 + \\beta_1 x^* + \\varepsilon^*$（$\\varepsilon^*$ 独立于训练集），其预测误差方差为：</p>
<div class="math-display">$$\\mathrm{Var}(Y_{\\text{new}} - \\hat{y}^*) = \\mathrm{Var}(\\varepsilon^*) + \\mathrm{Var}(\\hat{y}^*) = \\sigma^2 + \\sigma^2 h^* = \\sigma^2(1 + h^*)$$</div>
<p>用 $s^2$ 替换 $\\sigma^2$ 并配合 $t_{n-k-1}$ 分布即分别得到 CI 与 PI 公式。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>某城市房价线性回归模型在面积 $x^* = 120\\text{ m}^2$ 处给出：95% CI 为 $[290, 310]$ 万元，95% PI 为 $[230, 370]$ 万元。请判断以下哪种解读是正确的，并指出另外两种解读错在哪里：<br>
（A）"我们有 95% 的把握认为，所有 120 平米房屋的平均成交价在 $[290, 310]$ 万之间。"<br>
（B）"该城市 95% 的 120 平米房屋实际价格落在 $[290, 310]$ 万之间。"<br>
（C）"未来成交一套 120 平米房屋，其价格有 95% 概率在 $[230, 370]$ 万之间（在频率学派重复抽样意义下，该区间以 95% 概率覆盖新观测）。"</p>`,
      hint: `区分"总体均值（参数）"与"个体新观测（随机变量）"。`,
      answer: `<p><strong>（A）和（C）正确，（B）错误。</strong></p>
<ul>
  <li><strong>（A）正确：</strong>CI 针对的是条件均值 $\\mathbb{E}[Y \\mid x^* = 120]$，即所有该面积房屋的总体均价。</li>
  <li><strong>（B）错误：</strong>把针对均值的 CI 误用在了单个房屋个体分布上；实际上大多数个体房屋会因装修、楼层等随机差异大幅超出 $[290, 310]$。</li>
  <li><strong>（C）正确：</strong>PI 针对的是未来单套新房屋的实际观测 $Y_{\\text{new}}$（在重复抽样生成训练集并构建 PI 的意义下，覆盖率达 $95\\%$）。</li>
</ul>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>假设真实误差项 $\\varepsilon_i$ <strong>不是正态分布</strong>（例如明显右偏的指数偏移或重尾分布），但同方差且独立。当样本量 $n = 5{,}000$ 非常大时，请问：<br>
（1）基于正态假设计算的 95% <strong>置信区间（CI）</strong>近似有效吗？为什么？<br>
（2）基于正态假设计算的 95% <strong>预测区间（PI）</strong>近似有效吗？为什么？</p>`,
      hint: `中心极限定理（CLT）作用于平均/回归系数 $\\hat{\\boldsymbol{\\beta}}$，但能不能作用于单个未来的随机误差 $\\varepsilon^*$？`,
      answer: `<p><strong>（1）95% CI 近似有效：</strong>因为 $\\hat{y}^*$ 是大量观测响应的线性加权平均，根据<strong>中心极限定理（CLT）</strong>，只要样本量 $n$ 足够大，即使 $\\varepsilon_i$ 非正态，$\\hat{y}^*$ 的抽样分布也会渐近趋近于正态分布，故 CI 具有较强稳健性。</p>
<p><strong>（2）95% PI 仍然失效：</strong>在 PI 的预测误差 $Y_{\\text{new}} - \\hat{y}^* = \\varepsilon^* + (\\mathbb{E}[Y\\mid x^*] - \\hat{y}^*)$ 中，不管 $n$ 有多大，单独那一个未来误差 $\\varepsilon^*$ <strong>不会参与求平均</strong>，它永远保持原本的偏态或重尾分布！因此对称的 $\\hat{y}^* \\pm t\\cdot s$ 会严重错估单侧尾部覆盖率。</p>`
    },
    {
      type: '公式分析',
      difficulty: '进阶',
      question: `<p>在一个多变量回归（$k = 5$ 个自变量）中，某同学把预测区间公式的自由度写成了简单回归常用的 $n - 2$，而不是 $n - k - 1 = n - 6$。当 $n = 15$ 时，这种错误会导致算出的预测区间偏宽还是偏窄？为什么？</p>`,
      hint: `自由度越小，$t$ 分布尾部越厚，临界值 $t_{1-\\alpha/2, \\text{df}}$ 越大还是越小？`,
      answer: `<p>会导致算出的预测区间<strong>人为偏窄（过于乐观）</strong>。</p>
<p>因为真实自由度 $n - k - 1 = 9$ 小于误用的 $13$，而 $t$ 分布自由度越小时尾部越厚、临界值越大（$t_{0.975, 9} = 2.262 \\gt t_{0.975, 13} = 2.160$）；另外如果连 $s = \\sqrt{SSE/(n-k-1)}$ 也错用 $n-2$ 当分母，同样会低估 $s$，双重低估使实际覆盖率达不到 $95\\%$。</p>`
    },
    {
      type: '公式分析',
      difficulty: '进阶',
      question: `<p>在相同样本量 $n = 100$ 和相同误差标准差 $\\sigma = 5$ 下，研究团队 A 采集的自变量 $X$ 分散度很广（$\\sum(x_i - \\bar{x})^2 = 400$），团队 B 采集的自变量集中在一起（$\\sum(x_i - \\bar{x})^2 = 25$）。现都预测位于偏离均值 $x^* - \\bar{x} = 4$ 处的 $Y$：<br>
（1）哪个团队在 $x^*$ 处的 <strong>CI</strong> 明显更窄？<br>
（2）哪个团队的 <strong>PI</strong> 更窄？两者 PI 的差距会像 CI 差距那么悬殊吗？</p>`,
      hint: `对比 CI 括号里的 $\\frac{1}{100} + \\frac{16}{400}$ vs $\\frac{1}{100} + \\frac{16}{25}$，以及 PI 括号里各加上了 $1$ 之后的比值。`,
      answer: `<p><strong>（1）CI 对比：</strong></p>
<ul>
  <li>团队 A：$SE_{\\text{CI}} = 5\\sqrt{0.01 + 16/400} = 5\\sqrt{0.05} \\approx 1.118$；</li>
  <li>团队 B：$SE_{\\text{CI}} = 5\\sqrt{0.01 + 16/25} = 5\\sqrt{0.65} \\approx 4.031$（团队 A 的 CI 窄了 3.6 倍！）。</li>
</ul>
<p><strong>（2）PI 对比：</strong>加上不可约误差的 "$1$" 后：</p>
<ul>
  <li>团队 A：$SE_{\\text{PI}} = 5\\sqrt{1.05} \\approx 5.123$；</li>
  <li>团队 B：$SE_{\\text{PI}} = 5\\sqrt{1.65} \\approx 6.423$（团队 A 仅窄约 $20\\%$）。</li>
</ul>
<p><strong>规律：</strong>PI 受常数项 "$1$"（个体随机噪声 $\\sigma^2$）主导，所以改变实验设计对 CI 改善极其明显，对单点 PI 的改善相对有限。</p>`
    },
    {
      type: '综合应用',
      difficulty: '挑战',
      question: `<p>某保险公司有 1 名独立投保人 A，以及一个由 10,000 名特征完全相同且理赔相互独立的投保人组成的同质风险池 B（所有个体满足同一线性模型 $Y_i = \\beta_0 + \\beta_1 x^* + \\varepsilon_i$）。试比较预测 A 的理赔额与预测 B 的<strong>人均理赔额 $\\bar{Y}_{10{,}000}$</strong> 时，两者的预测区间标准误有何关联（写出各自近似方差公式）？这如何与第 9 章的两大误差来源对应？</p>`,
      hint: `对风险池 B 的人均理赔额 $\\bar{Y}_m = \\hat{y}^* + (\\mathbb{E}[Y\\mid x^*] - \\hat{y}^*) + \\frac{1}{m}\\sum_{j=1}^m \\varepsilon_j^*$ 求误差方差！注意虽然个体随机误差被平均掉了 $\\sigma^2/m$，但参数估计误差对所有 $m$ 份保单是<strong>共同</strong>的（无法靠大数定律分散）！`,
      answer: `<p>设独立新保单数为 $m = 10{,}000$，池内平均理赔额为 $\\bar{Y}_m = \\beta_0 + \\beta_1 x^* + \\bar{\\varepsilon}_m$，用同一个拟合模型给出预测 $\\hat{y}^*$，预测误差为：</p>
<div class="math-display">$$\\bar{Y}_m - \\hat{y}^* = \\big(\\mathbb{E}[Y\\mid x^*] - \\hat{y}^*\\big) + \\bar{\\varepsilon}_m$$</div>
<p>因此其预测误差方差为：</p>
<div class="math-display">$$\\mathrm{Var}(\\bar{Y}_m - \\hat{y}^*) = \\sigma^2 h^* + \\frac{\\sigma^2}{m} = \\sigma^2\\left(\\frac{1}{m} + h^*\\right)$$</div>
<ul>
  <li>对于<strong>单张保单 A（$m = 1$）</strong>，就是标准 PI 公式 $\\sigma^2(1 + h^*)$；</li>
  <li>对于<strong>大风险池 B（$m = 10{,}000$）</strong>，个体不可约随机误差 $\\sigma^2/m$ 被大数定律几乎分散殆尽，但<strong>参数估计误差 $\\sigma^2 h^*$ 是系统性的</strong>，无法通过扩大新承保人数 $m$ 消除——此时风险池均值预测区间就退化为收敛到 <strong>CI</strong>（$\\sigma^2 h^*$）！</li>
</ul>`
    }
  ],

  10: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>某互联网平台基于 $n = 2{,}000{,}000$ 条用户点击记录拟合线性回归，发现网页按钮灰度每调深 1 个单位，用户单次消费额平均增加 $0.003$ 元，对应 $t = 8.5$、$p \\lt 10^{-16}$。请从 <strong>Statistical Significance（统计显著性）与 Practical Significance（实际显著性）</strong> 的区别出发，评价管理层应如何解读这一结果。</p>`,
      hint: `回顾公式 $t = \\frac{\\hat{\\beta}_1}{s_{\\hat{\\beta}_1}}$ 中 $s_{\\hat{\\beta}_1}$ 与 $\\frac{1}{\\sqrt{n-1}}$ 成正比。`,
      answer: `<p>这是典型的<strong>"统计显著但未必具有实际意义"</strong>的案例：</p>
<ul>
  <li><strong>统计显著的原因：</strong>样本量 $n = 200$ 万极其庞大，使标准误 $s_{\\hat{\\beta}_1}$ 缩减到约 $0.00035$ 元，哪怕真实效应极微弱（$0.003$ 元），$t$ 统计量依然高达 $8.5$，高度统计显著（说明该微小差异不是纯随机噪声）。</li>
  <li><strong>实际显著性评估：</strong>必须结合业务规模与改造成本判断——如果一次点击单价上百元，$0.003$ 元的变化对利润微不足道（不具实际意义）；但如果全平台年点击量高达百亿次且改色成本为零，微小的单次提升乘以规模后仍可能产生可观收益。关键在于不能把 "$p$ 值极小" 误当成 "效应量巨大"。</li>
</ul>`
    },
    {
      type: '场景应用',
      difficulty: '进阶',
      question: `<p>某医疗保险公司想评估甲、乙两家医院的手术费用是否偏高（<strong>Benchmarking / 基准分析</strong>）。直接对比两家医院的平均手术费，发现甲医院人均 5.2 万元、乙医院人均 3.8 万元。但用包含患者年龄、并发症数量、手术复杂度在内的多元回归模型进行基准分析后，甲医院的平均残差为 $-0.4$ 万元，乙医院为 $+0.5$ 万元。请说明哪家医院的实际控费表现更好？为什么不能直接比原始均值？</p>`,
      hint: `基准分析的核心是在"控制了所有可观测风险混杂因素之后"，看实际支出 $y_i$ 相对模型预期基准 $\\hat{y}_i$ 的偏离。`,
      answer: `<p><strong>甲医院的实际控费表现更好。</strong></p>
<p>直接比较原始均值（5.2 万 vs 3.8 万）忽视了病人结构差异（Case-mix difference）——甲医院可能收治了更多高龄、复杂重症患者。通过回归建立条件期望基准 $\\hat{y}_i$ 后：</p>
<ul>
  <li>甲医院实际费用低于考虑病情难度后的预期基准（平均残差 $y_i - \\hat{y}_i = -0.4$ 万元），说明其在同等条件下费用控制更优；</li>
  <li>乙医院虽然绝对费用低，但比同等简单病例的预期花费还高出了 $+0.5$ 万元，值得进一步审计核查。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>第 10 章强调应尽量追求<strong>简约模型（Parsimonious models）</strong>，认为减少无关变量不仅是美学问题，往往还能在样本外预测中打败更复杂的大模型。请从<strong>方差、共线性、过拟合与可解释性</strong>四个角度系统阐述其理由。</p>`,
      hint: `回顾前面第 1、3、5、8 章所学：多余变量怎样拖累样本外表现？`,
      answer: `<p>简约模型在实践与预测中具备四大优势：</p>
<ol>
  <li><strong>降低预测方差：</strong>每增加一个无效变量都会消耗 1 个自由度并引入额外的参数估计噪声，使预测区间 $\\hat{y}^*$ 的方差变大，增加过拟合风险，降低样本外精度。</li>
  <li><strong>减少共线性风险：</strong>冗余变量容易与核心预测因子相关，推高 $VIF$，导致关键特征的系数估计不稳定、标准误虚高。</li>
  <li><strong>提升可解释性与可沟通性：</strong>变量越少，业务团队和监管方越容易把握核心驱动因素并发现异常。</li>
  <li><strong>降低数据收集与维护成本：</strong>生产环境中需要长期采集的特征越少，缺失值与数据损坏的故障面就越小。</li>
</ol>`
    },
    {
      type: '方法对比',
      difficulty: '挑战',
      question: `<p>当数据集某关键变量存在约 $15\\%$ 的缺失值时，第 10 章提到了三种处理方案：（1）删除含缺失值的观测（Complete-case analysis）；（2）直接删除该变量；（3）用均值或回归算法插补缺失值（Single Imputation）。请深入分析方案（3）为何会导致"<strong>插补后的样本变异性低于真实数据</strong>"，进而给回归系数标准误与预测区间带来什么隐患？</p>`,
      hint: `插补值落在条件均值或总均值上，缺少了原本应该有的随机误差 $\\varepsilon$！`,
      answer: `<p><strong>变异性低估机制：</strong>无论是用样本均值插补还是用其他特征拟合的回归值 $\\hat{x}$ 做单一插补，填进去的数值都是一个<strong>确定性点估计</strong>，丢掉了现实中本应存在的随机波动部分。</p>
<p><strong>隐患：</strong></p>
<ul>
  <li>数据集的总体方差与相关性结构被人为压扁（均值插补会明显扭曲协方差）；</li>
  <li>在插补后的完整表上运行 OLS，软件误以为拥有了 $100\\%$ 真实观测，从而算出<strong>偏小的残差标准误 $s$ 和偏小的系数标准误</strong>，导致 $p$ 值过于乐观、置信区间与预测区间过窄（可采用多重插补 Multiple Imputation 纳入插补不确定性来缓解）。</li>
</ul>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>延续缺失数据问题：假设在车险客户调查中，高风险或高收入人群更不愿意填写"年收入"这一栏（即缺失概率依赖于未被观测到的年收入本身，属于非随机缺失 MNAR）。此时采用方案（1）"直接删除所有缺失该变量的观测"来做理赔回归，会发生什么系统性问题？</p>`,
      hint: `思考剩余样本还是总体的随机代表吗？当样本筛选与响应 $Y$ 或缺失变量自身有关时会怎样？`,
      answer: `<p>直接做完整案例分析（删除缺失观测）会导致严重的<strong>选择偏差（Selection Bias）</strong>：</p>
<ul>
  <li>剩余子样本不再代表整个目标投保人群（例如样本中系统性缺少高收入/高风险人群）；</li>
  <li>如果缺失机制同时直接或间接与理赔额 $Y$ 相关，那么在截断样本上估计出的回归截距与斜率都会产生<strong>有偏估计</strong>，不能直接推广到全部投保人群中去（相比之下，只有在完全随机缺失 MCAR 条件下，删除观测才保持无偏，仅损失样本量精度）。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在第 10 章"回归模型的用途"中指出：用于预测时<strong>必须提供预测区间（PI）而不只是点预测</strong>。请结合两个具体风险场景说明：如果模型 A 和模型 B 对同一事件给出完全相同的点预测 $\\hat{y}^* = 100$ 万元，为什么仅看点预测会导致决策灾难？</p>`,
      hint: `考虑两个不同模型或两类风险资产，一个 $PI = [95, 105]$，另一个 $PI = [20, 180]$。`,
      answer: `<p>点预测只代表条件均值 $\\mathbb{E}[Y \\mid x^*]$，完全隐藏了结果的不确定性范围：</p>
<ul>
  <li>如果项目 A 的 $95\\%$ PI 是 $[95, 105]$ 万元，而项目 B 的 $95\\%$ PI 是 $[20, 180]$ 万元，尽管期望赔付都是 100 万，但项目 B 面临极高的亏损尾部风险，保险公司必须为项目 B 计提远高于项目 A 的风险资本金或设置再保险安排；</li>
  <li>此外，如果某客户的观测处在高杠杆外推区，点预测可能看起来很合理，但极宽的 PI 会立即向决策者发出"模型对该样本毫无把握"的警告信号。</li>
</ul>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>一名初级分析师在已有的模型 $Y \\sim X_1$（其中 $\\hat{\\beta}_1 = 5.0,\\ p = 0.001$）中，为了"控制更多因素"，盲目加入了与 $X_1$ 相关系数高达 $0.98$ 的冗余变量 $X_2$。结果两个变量的 $p$ 值双双变成 $0.45$。初级分析师得出结论："原来 $X_1$ 并不重要，两个变量都可以删掉。" 请指出他的逻辑谬误并给出正确的排查步骤。</p>`,
      hint: `单个 $t$ 检验检验的是"在保留另一个变量的前提下，该变量是否提供额外的边际信息"。`,
      answer: `<p><strong>逻辑谬误：</strong>$p = 0.45$ 并不表示 $X_1$ 对 $Y$ 没有解释力，它只表示"在模型里已经有了几乎一模一样的 $X_2$ 时，$X_1$ 无法提供额外独立信息"（高 VIF 造成标准误暴涨）。如果同时删掉 $X_1$ 和 $X_2$，模型将丢失核心预测信号，$R^2$ 会断崖式下跌。</p>
<p><strong>正确步骤：</strong></p>
<ol>
  <li>查看方差膨胀因子（$VIF$，此处 $VIF = 1/(1-0.98^2) \\approx 25.3$）及整体 $F$ 检验或联合嵌套 $F$ 检验（$H_0: \\beta_1 = \\beta_2 = 0$）；</li>
  <li>根据业务可解释性与测量可靠性，在 $X_1$ 与 $X_2$ 中<strong>保留其中一个</strong>即可，切勿全删。</li>
</ol>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>我们常把多元回归系数 $\\hat{\\beta}_1$ 解读为："在保持所有其他自变量不变的情况下，$X_1$ 增加 1 单位时 $Y$ 期望的平均变化。" 请指出这种解读在以下两种情况下的局限性：<br>
（1）模型中含有 $X_1$ 的非线性项或交互项（如 $X_1^2$ 或 $X_1 X_2$）；<br>
（2）现实中 $X_1$ 的变化必然伴随 $X_2$ 的联动变化（例如身高 $X_1$ 与体重 $X_2$）。</p>`,
      hint: `对回归方程关于 $X_1$ 求偏导 $\\frac{\\partial \\mathbb{E}[Y \\mid X]}{\\partial X_1}$。`,
      answer: `<p><strong>（1）含非线性或交互项时：</strong>例如 $Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_1^2 + \\beta_3 X_1 X_2$，此时 $X_1$ 的边际效应为 $\\frac{\\partial \\mathbb{E}[Y\\mid X]}{\\partial X_1} = \\beta_1 + 2\\beta_2 X_1 + \\beta_3 X_2$。它不再等于常数 $\\beta_1$，且代数上根本不可能在改变 $X_1$ 的同时"保持 $X_1^2$ 不变"。</p>
<p><strong>（2）变量强物理关联时：</strong>若只改变 $X_1$ 而强行固定强关联的 $X_2$（比如要求一个人增重 30 公斤但腰围绝对不变），往往会落入数据从未覆盖的空白外推区域，此时数学上的偏导数缺乏现实干预意义（也不能直接等同于因果效应）。</p>`
    },
    {
      type: '综合应用',
      difficulty: '挑战',
      question: `<p>你接手了一位前任分析师提交的回归模型报告：模型包含 18 个特征，在 $n = 250$ 个观测上 $R^2 = 0.86$，但你发现：其中 6 个变量 $p \\gt 0.4$，最大 $VIF = 32$，某关键特征缺失率达 $35\\%$ 且前任用该列中位数直接做了填充，且报告仅给出了点预测而没有测试集验证。请列出一份按优先级排序的<strong>模型整改与验证清单</strong>。</p>`,
      hint: `结合数据清洗/缺失机制 $\\to$ 共线性与变量简约化 $\\to$ 模型诊断 $\\to$ 样本外交叉验证与区间预测。`,
      answer: `<p><strong>整改与验证清单：</strong></p>
<ol>
  <li><strong>核查缺失数据机制：</strong>$35\\%$ 的缺失率极高，中位数单一插补已严重压低方差并扭曲相关关系；需先追查缺失原因（MCAR/MAR/MNAR），考虑增加缺失指示变量、使用多重插补，或评估删去该变量对替代特征的影响。</li>
  <li><strong>处理严重共线性（$VIF = 32$）：</strong>排查高度相关的冗余变量组，结合领域知识或逐步/正则化方法（Ridge/Lasso）剔除或合并冗余特征，向简约模型靠拢。</li>
  <li><strong>剔除无贡献冗余变量：</strong>对 $p \\gt 0.4$ 的变量组进行嵌套 $F$ 检验或基于 BIC/CV 筛选，避免过拟合（18 个变量对 $n=250$ 已较冗余）。</li>
  <li><strong>诊断与区间输出：</strong>检查残差图、离群点与 Cook 距离；最后通过 5/10 折交叉验证评估真实样本外 MSE，并在预测输出中补充预测区间（PI）。</li>
</ol>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在构建回归模型时，如果在没有实质性理由的情况下单纯为了追求训练 $R^2$ 上升而不断往模型里塞入特征（或高次项），为什么会导致："<strong>样本内拟合看起来越来越完美，但用该模型去解释业务机制或做下季度预测时反而一塌糊涂</strong>"？</p>`,
      hint: `联系第 1 章的 Bias-Variance 权衡与第 10 章的变量选择原则。`,
      answer: `<p>因为样本内 $R^2$ 是对历史训练数据（信号 + 当期随机噪声）的拟合程度度量：不断增加特征会让模型用自由度去强行匹配历史数据中的偶然噪声（方差急剧升高）。</p>
<p>在业务解释上，过多冗余或共线变量使各系数的大小和正负号严重失真，失去客观稳定性；在下季度预测时，历史上的偶然噪声不会重演，模型学到的虚假模式反而会转化为巨大的样本外预测偏差和波动。</p>`
    }
  ],

  11: [
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>在精算建模正值理赔金额 $Y \\gt 0$ 时，许多同学容易混淆"<strong>对响应变量取对数后跑普通线性回归：$\\mathbb{E}[\\ln Y] = \\boldsymbol{\\beta}'\\boldsymbol{X}$</strong>"与"<strong>使用对数连接的 GLM：$\\ln(\\mathbb{E}[Y]) = \\boldsymbol{\\beta}'\\boldsymbol{X}$</strong>"。请从 Jensen 不等式和预测目标角度解释这两者的本质区别，并说明为何直接对 OLS 的 $\\widehat{\\ln Y}$ 取指数 $\\exp(\\widehat{\\ln Y})$ 会低估 $\\mathbb{E}[Y]$？</p>`,
      hint: `因为 $\\exp(\\cdot)$ 是严格凸函数，利用 Jensen 不等式 $\\mathbb{E}[\\exp(Z)] \\gt \\exp(\\mathbb{E}[Z])$。`,
      answer: `<p><strong>核心区别：</strong></p>
<ul>
  <li>对数变换 OLS 建立的是<strong>条件几何均值 / 中位数</strong>（若误差对称）模型：$\\ln Y = \\boldsymbol{\\beta}'\\boldsymbol{X} + \\varepsilon \\implies \\mathbb{E}[Y \\mid X] = \\exp(\\boldsymbol{\\beta}'\\boldsymbol{X})\\cdot \\mathbb{E}[e^{\\varepsilon}]$。当 $\\varepsilon \\sim N(0, \\sigma^2)$ 时，$\\mathbb{E}[e^\\varepsilon] = e^{\\sigma^2/2} \\gt 1$，直接取 $\\exp(\\widehat{\\ln Y})$ 会系统性低估理赔期望 $\\mathbb{E}[Y]$。</li>
  <li>对数连接 GLM 直接对<strong>原始条件均值</strong>建模：$g(\\mathbb{E}[Y]) = \\ln(\\mathbb{E}[Y]) = \\boldsymbol{\\beta}'\\boldsymbol{X}$，因此 $\\hat{\\mu} = \\exp(\\hat{\\boldsymbol{\\beta}}'\\boldsymbol{X})$ 直接就是 $\\mathbb{E}[Y]$ 的一致估计，无需重变换偏差修正，且容许 $Y = 0$（如泊松分布）。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>已知泊松分布的质量函数为 $f(y; \\lambda) = \\frac{\\lambda^y e^{-\\lambda}}{y!}$（$\\lambda \\gt 0$）。请将其改写为线性指数族统一形式：</p>
<div class="math-display">$$f(y; \\theta, \\phi) = \\exp\\left(\\frac{y\\theta - b(\\theta)}{\\phi} + S(y, \\phi)\\right)$$</div>
<p>明确写出自然参数 $\\theta$、尺度参数 $\\phi$、函数 $b(\\theta)$ 与 $S(y, \\phi)$，并利用 $b'(\\theta)$ 与 $\\phi b''(\\theta)$ 验证泊松分布的均值、方差与标准连接函数 $g(\\mu)$。</p>`,
      hint: `把 $\\lambda^y e^{-\\lambda} / y!$ 放进 $\\exp(\\cdots)$ 里，令 $\\theta = \\ln \\lambda$。`,
      answer: `<p><strong>改写过程：</strong></p>
<div class="math-display">$$f(y; \\lambda) = \\exp\\big(y\\ln\\lambda - \\lambda - \\ln(y!)\\big)$$</div>
<p>对照指数族标准形式可得：</p>
<ul>
  <li>自然参数 $\\theta = \\ln \\lambda$（即 $\\lambda = e^\\theta$）；</li>
  <li>尺度参数 $\\phi = 1$；</li>
  <li>$b(\\theta) = \\lambda = e^\\theta$；</li>
  <li>$S(y, \\phi) = -\\ln(y!)$。</li>
</ul>
<p><strong>验证均值、方差与标准连接：</strong></p>
<ul>
  <li>$\\mathbb{E}[Y] = b'(\\theta) = e^\\theta = \\lambda = \\mu$；</li>
  <li>$\\mathrm{Var}(Y) = \\phi\\,b''(\\theta) = 1 \\cdot e^\\theta = \\mu$；</li>
  <li>标准连接要求 $\\eta = \\theta$，因 $\\theta = \\ln\\mu$，故标准连接为 <strong>对数连接（log link）</strong> $g(\\mu) = \\ln \\mu$。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>同样利用指数族均值-方差公式，若正态分布 $N(\\mu, \\sigma^2)$ 写为 $f(y;\\theta,\\phi) = \\exp\\left(\\frac{y\\mu - \\mu^2/2}{\\sigma^2} - \\frac{y^2}{2\\sigma^2} - \\frac{1}{2}\\ln(2\\pi\\sigma^2)\\right)$，请指出其 $\\theta, \\phi, b(\\theta)$；再对照表中的 Gamma 分布（$b'(\\theta) = -1/\\theta$），推导出 Gamma 分布的方差函数 $b''(\\theta)$ 与标准连接 $g(\\mu)$，并说明实务中拟合 Gamma GLM 时为什么常常改用 $\\ln \\mu$ 连接而非标准连接？</p>`,
      hint: `对 $\\mu = b'(\\theta) = -1/\\theta$ 反解 $\\theta = -1/\\mu$，再对 $b'(\\theta)$ 关于 $\\theta$ 求导即得 $b''(\\theta)$。`,
      answer: `<p><strong>1. 正态分布：</strong>$\\theta = \\mu,\\ \\phi = \\sigma^2,\\ b(\\theta) = \\theta^2/2$，故 $b'(\\theta) = \\theta = \\mu,\\ b''(\\theta) = 1$，方差为 $\\sigma^2$，标准连接为恒等连接 $g(\\mu) = \\mu$。</p>
<p><strong>2. Gamma 分布推导：</strong>由 $b'(\\theta) = -\\frac{1}{\\theta} = \\mu$，反解得标准连接 $g(\\mu) = \\theta = -\\frac{1}{\\mu}$（倒数连接）。对其求导得：</p>
<div class="math-display">$$b''(\\theta) = \\frac{d}{d\\theta}\\left(-\\frac{1}{\\theta}\\right) = \\frac{1}{\\theta^2} = (-\\mu)^2 = \\mu^2$$</div>
<p><strong>3. 实务常用 log 连接的原因：</strong>倒数标准连接 $\\mu = -1/(\\boldsymbol{\\beta}'\\boldsymbol{X})$ 无法保证线性预测子始终为负，极易在某些特征组合下产生<strong>负数均值预测 $\\hat{\\mu} \\le 0$</strong>（对正值损失无意义）或数值收敛困难；而 log 连接 $\\mu = \\exp(\\boldsymbol{\\beta}'\\boldsymbol{X})$ 恒严格为正，且系数呈直观的乘数费率因子解释。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>第 11 章提到："若采用标准连接（canonical link）且模型包含截距项，则拟合均值之和必然等于观测值之和，即 $\\sum_{i=1}^n y_i = \\sum_{i=1}^n \\hat{\\mu}_i$。" 请从指数族的对数似然函数 $\\ell(\\boldsymbol{\\beta}) = \\sum_{i=1}^n \\left[\\frac{y_i\\theta_i - b(\\theta_i)}{\\phi} + S(y_i, \\phi)\\right]$ 对截距 $\\beta_0$ 求偏导（即得分方程 Score equation）证明这一性质！</p>`,
      hint: `标准连接意味着 $\\theta_i = \\eta_i = \\beta_0 + \\sum_{j=1}^k \\beta_j x_{ij}$，故 $\\frac{\\partial \\theta_i}{\\partial \\beta_0} = 1$。`,
      answer: `<p><strong>证明：</strong>在标准连接下，$\\theta_i = \\eta_i = \\beta_0 + \\sum_{j=1}^k \\beta_j x_{ij}$，因此 $\\frac{\\partial \\theta_i}{\\partial \\beta_0} = 1$。在 MLE 处，对数似然对 $\\beta_0$ 的得分方程为 0：</p>
<div class="math-display">$$\\frac{\\partial \\ell}{\\partial \\beta_0} = \\sum_{i=1}^n \\frac{y_i - b'(\\theta_i)}{\\phi} \\cdot \\frac{\\partial \\theta_i}{\\partial \\beta_0} = \\frac{1}{\\phi} \\sum_{i=1}^n (y_i - \\mu_i) = 0$$</div>
<p>从而 MLE 必满足 $\\sum_{i=1}^n y_i = \\sum_{i=1}^n \\hat{\\mu}_i$（总实际赔付/次数与模型总预测严格平衡，这是精算定价中极其宝贵的"总保费平衡"性质；若改用非标准连接，此等式一般不再严格成立）。</p>`
    },
    {
      type: '模型选择',
      difficulty: '进阶',
      question: `<p>线性指数族中各分布的方差函数 $V(\\mu) = b''(\\theta)$ 呈现递增阶梯：Normal 为 $1$，Poisson 为 $\\mu$，Gamma 为 $\\mu^2$，Inverse Gaussian 为 $\\mu^3$。假定你在探索某正值连续理赔数据时发现：当某保单群体的预测均值 $\\hat{\\mu}$ 翻倍时，其观测的标准差大致也跟着翻倍（即变异系数 $\\mathrm{SD}/\\mu$ 近似恒定）。你应该优先尝试哪种分布族？如果发现标准差随 $\\mu^{1.5}$ 增长呢？</p>`,
      hint: `$\\mathrm{SD}(Y) = \\sqrt{\\phi\\, b''(\\theta)}$；检验标准差与 $\\mu$ 的幂次关系。`,
      answer: `<p><strong>1. 标准差与 $\\mu$ 成正比：</strong>意味着方差 $\\mathrm{Var}(Y) \\propto \\mu^2$，正好对应 <strong>Gamma 分布</strong>（$b''(\\theta) = \\mu^2$，在 Gamma 分布中变异系数 $\\mathrm{CV} = \\sqrt{\\phi}$ 为常数）。</p>
<p><strong>2. 标准差随 $\\mu^{1.5}$ 增长：</strong>意味着方差 $\\mathrm{Var}(Y) \\propto \\mu^3$，对应右偏尾部更极端的 <strong>逆高斯分布（Inverse Gaussian）</strong>（$b''(\\theta) = \\mu^3$）。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在 GLM 参数估计中，通常通过最大化对数似然求解得分方程（Score = 0），并利用<strong>信息矩阵（Information matrix）的逆</strong>获得参数估计量 $\\hat{\\boldsymbol{\\beta}}$ 的协方差矩阵。这与普通正态线性回归（OLS）的统计推断相比，在精确分布结论上有何不同？</p>`,
      hint: `OLS 在正态假设下小样本 $t/F$ 检验是精确的，而 GLM 一般依赖 MLE 的什么性质？`,
      answer: `<p>在普通正态线性回归中，由于响应误差严格正态且有封闭线性解，小样本下的 $t$ 分布和 $F$ 分布是<strong>精确的（exact）</strong>。</p>
<p>而在一般 GLM（如 Logistic、Poisson、Gamma）中，得分方程往往是非线性的，没有封闭解析解（需通过 IRLS / Newton-Raphson 迭代求解），因此 $\\hat{\\boldsymbol{\\beta}}$ 服从正态分布及协方差等于信息矩阵之逆的结论属于<strong>大样本渐近性质（asymptotic）</strong>——仅当样本量足够大时，基于正态近似的 Wald 检验和卡方近似才准确。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某精算师对 $N = 104$ 个风险单元格拟合了一个含 $k = 3$ 个自变量（含截距，共 $p = 4$ 个参数）的 GLM。在名义模型（$\\phi = 1$）下算得皮尔逊残差平方和 $\\sum_{i=1}^{104} \\frac{(y_i - \\hat{\\mu}_i)^2}{\\widehat{\\mathrm{Var}}_0(y_i)} = 320$。请：<br>
（1）估计过度离散参数 $\\hat{\\sigma}^2$；<br>
（2）假设原名义模型下自变量 $x_1$ 的系数估计为 $\\hat{\\beta}_1 = 0.40$，标准误为 $s_{\\hat{\\beta}_1}^{\\text{nominal}} = 0.12$（对应 $z = 3.33$）。在考虑过度离散修正后，新的系数估计 $\\hat{\\beta}_1$、新标准误以及新的 Wald $z$ 统计量分别是多少？</p>`,
      hint: `套用 $\\hat{\\sigma}^2 = \\frac{1}{N-p}\\sum \\frac{(y_i - \\hat{\\mu}_i)^2}{\\widehat{\\mathrm{Var}}_0(y_i)}$，且系数点估计不受 $\\sigma^2$ 影响，但协方差矩阵需乘以 $\\hat{\\sigma}^2$！`,
      answer: `<p><strong>（1）估计过度离散参数：</strong>自由度 $N - p = 104 - 4 = 100$：</p>
<div class="math-display">$$\\hat{\\sigma}^2 = \\frac{320}{100} = \\mathbf{3.20}$$</div>
<p>（说明观测数据的真实方差大约是名义模型预期方差的 $3.2$ 倍，存在明显过度离散。）</p>
<p><strong>（2）对点估计与推断的修正：</strong></p>
<ul>
  <li><strong>系数点估计：</strong>由于常数倍数 $\\sigma^2$ 在得分方程中消去，点估计<strong>保持不变</strong>，仍为 $\\hat{\\beta}_1 = \\mathbf{0.40}$。</li>
  <li><strong>修正标准误：</strong>$s_{\\hat{\\beta}_1}^{\\text{corrected}} = \\sqrt{\\hat{\\sigma}^2}\\, s_{\\hat{\\beta}_1}^{\\text{nominal}} = \\sqrt{3.20} \\times 0.12 \\approx 1.7889 \\times 0.12 \\approx \\mathbf{0.2147}$。</li>
  <li><strong>修正 $z$ 统计量：</strong>$z = \\frac{0.40}{0.2147} \\approx \\mathbf{1.86}$（在 $5\\%$ 水平 $|z| \\lt 1.96$，不再显著！）。忽视过度离散会导致严重的假显著误判。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>上一题中我们指出"在引入过度离散参数 $\\sigma^2$ 时，系数点估计 $\\hat{\\boldsymbol{\\beta}}$ 保持不变"。请从指数族得分方程出发简要证明这一事实，并说明在存在过度离散时，似然比检验（LRT）或偏差统计量为何不能再直接与 $\\chi^2$ 比较，而应除以 $\\hat{\\sigma}^2$？</p>`,
      hint: `在拟似然（Quasi-likelihood）方程 $\\sum \\frac{y_i - \\mu_i}{\\sigma^2 \\phi V(\\mu_i)} \\frac{\\partial \\mu_i}{\\partial \\beta_j} = 0$ 中，常数 $\\sigma^2$ 可以直接乘到等号右边消掉。`,
      answer: `<p><strong>点估计不变性：</strong>若将真实方差放大为 $\\sigma^2 \\phi V(\\mu_i)$，对应的拟得分方程为：</p>
<div class="math-display">$$\\sum_{i=1}^n \\frac{y_i - \\mu_i}{\\sigma^2 \\phi\\, V(\\mu_i)} \\frac{\\partial \\mu_i}{\\partial \\beta_j} = 0$$</div>
<p>由于 $\\sigma^2 \\gt 0$ 是与观测 $i$ 无关的全局常数，两边同乘 $\\sigma^2$ 后方程完全退化为名义模型的得分方程，因此求解出的 $\\hat{\\boldsymbol{\\beta}}$ <strong>完全相同</strong>。</p>
<p><strong>检验统计量调整：</strong>而名义方差被低估了 $\\sigma^2$ 倍，所以卡方型统计量（如 Pearson $Q$ 和偏差差异 $\\Delta D$）都被虚高放大了 $\\sigma^2$ 倍；做检验时必须用 $\\Delta D / (\\phi\\hat{\\sigma}^2)$（或构造类似回归的 $F$ 统计量）来消除虚高的离散倍增。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>请对比指数族公式中的尺度参数 $\\phi$ 与过度离散系数 $\\sigma^2$：（1）对于二项分布（Bernoulli, $m=1$）与泊松分布，它们的名义 $\\phi$ 分别等于多少？为什么在个体二元伯努利数据（$y_i \\in \\{0, 1\\}$）中<strong>不可能出现真正意义上的过度离散</strong>，而分组二项计数（$m_i \\gt 1$）或泊松计数却经常出现？</p>`,
      hint: `如果 $Y \\in \\{0, 1\\}$ 且 $\\mathbb{E}[Y] = \\pi$，那么分布已经完全被 $\\pi$ 唯一决定了——它的方差还能比 $\\pi(1-\\pi)$ 更大吗？`,
      answer: `<p><strong>1. 名义 $\\phi$：</strong>对于标准 Bernoulli（$m=1$）与 Poisson 分布，名义尺度参数均固定为 $\\phi = 1$（而 Normal 分布中 $\\phi = \\sigma^2$ 是自由参数）。</p>
<p><strong>2. 非分组 Bernoulli 无过度离散的原因：</strong>任何取值仅限于 $\\{0, 1\\}$ 且均值为 $\\pi$ 的随机变量，必定有 $\\mathbb{E}[Y^2] = \\mathbb{E}[Y] = \\pi$，因此其方差在数学上被死死锁死为 $\\mathrm{Var}(Y) = \\pi - \\pi^2 = \\pi(1 - \\pi)$，<strong>既不可能过度离散也不可能欠离散</strong>。只有在<strong>分组二项数据</strong>（例如同一单元格内 $m_i$ 个人之间存在正相关或未观测到的组间异质性）或<strong>泊松计数数据</strong>中，真实方差才会突破名义公式。</p>`
    },
    {
      type: '场景判断',
      difficulty: '进阶',
      question: `<p>某保险公司要拟合两个独立的模型：<br>
模型 I：预测理赔发生的<strong>概率</strong>（索赔 $= 1$ vs 无索赔 $= 0$）；<br>
模型 II：预测已出险保单的<strong>理赔严重度</strong>（正右偏金额，样本显示随预期赔付增大，条件标准差与均值同比例放大）。<br>
请为模型 I 与模型 II 分别指定最合适的<strong>指数族分布</strong>与<strong>连接函数</strong>，并说明理由。</p>`,
      hint: `二元概率选 Bernoulli/Binomial + Logit；正右偏且 SD 与均值成正比选 Gamma + Log。`,
      answer: `<p><strong>模型 I（发生频率/二元索赔）：</strong></p>
<ul>
  <li>分布：<strong>Binomial（Bernoulli）分布</strong>，因为响应严格取 0 或 1；</li>
  <li>连接函数：<strong>Logit 连接</strong> $\\ln\\frac{\\pi}{1-\\pi}$（标准连接），保证概率严格落在 $(0, 1)$ 且系数具有直观的 $\\exp(\\beta_j)$ 优势比解释。</li>
</ul>
<p><strong>模型 II（理赔严重度）：</strong></p>
<ul>
  <li>分布：<strong>Gamma 分布</strong>，因为响应严格为正、右偏，且方差 $\\propto \\mu^2$（标准差与均值同比例增大）；</li>
  <li>连接函数：实务上通常选用 <strong>Log 连接 $\\ln \\mu$</strong>（非标准连接），既保证预测赔付严格为正，又可像费率表乘法因子一样直接以 $\\exp(\\beta_j)$ 解释风险系数。</li>
</ul>`
    }
  ],

  12: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>如果直接把二元变量 $Y \\in \\{0, 1\\}$ 当作连续变量来跑普通线性回归（即<strong>线性概率模型 LPM</strong>：$Y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$），教材指出它有三大致命缺陷。请逐一解释这三大缺陷背后的数学原因，并说明为何 Logistic 回归的 Logit 变换能一并解决它们？</p>`,
      hint: `思考 $\\beta_0 + \\beta_1 x_i$ 的值域是 $(-\\infty, +\\infty)$，而 $\\mathrm{Var}(Y_i \\mid x_i) = \\pi_i(1-\\pi_i)$ 依赖于 $x_i$。`,
      answer: `<p><strong>LPM 三大缺陷：</strong></p>
<ol>
  <li><strong>预测值越界：</strong>线性组合 $\\beta_0 + \\beta_1 x_i$ 可取任意实数，极易给出小于 0 或大于 1 的非法"概率预测"。</li>
  <li><strong>必然存在异方差：</strong>因 $Y_i \\mid X_i \\sim \\text{Bernoulli}(\\pi_i)$，其条件方差为 $\\pi_i(1-\\pi_i) = (\\beta_0 + \\beta_1 x_i)(1 - \\beta_0 - \\beta_1 x_i)$，明显随 $x_i$ 变化，违反 OLS 同方差假设。</li>
  <li><strong>残差分布非正态且无常规诊断意义：</strong>给定 $x_i$ 时，残差只能取两个离散值（$1 - \\hat{y}_i$ 或 $-\\hat{y}_i$），完全不服从正态分布。</li>
</ol>
<p><strong>Logistic 回归的解决：</strong>Logit 连接把 $(0, 1)$ 映射到 $(-\\infty, +\\infty)$，反函数 $\\pi(\\eta) = \\frac{e^\\eta}{1+e^\\eta}$ 严格保证概率在 $(0, 1)$ 内；同时基于二项分布极大似然估计，天然把 $\\pi_i(1-\\pi_i)$ 的方差结构纳入权重，无需同方差或正态残差假设。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某客户违约预测 Logistic 回归模型拟合结果为：</p>
<div class="math-display">$$\\hat{\\eta} = \\ln\\left(\\frac{\\hat{\\pi}}{1 - \\hat{\\pi}}\\right) = -2.0 + 0.6 x_1 - 0.5 x_2$$</div>
<p>其中 $x_1$ 为负债收入比，$x_2$ 为信用年限。请计算：<br>
（1）当 $x_1 = 3,\\ x_2 = 2$ 时，该客户违约的 <strong>odds（优势）</strong> 与 <strong>违约概率 $\\hat{\\pi}$</strong>；<br>
（2）保持 $x_2$ 不变，若 $x_1$ 增加 $2$ 个单位，违约的 odds 会变为原来的多少倍？对数优势（log-odds）变化多少？</p>`,
      hint: `先算出 $\\hat{\\eta}$，则 $\\text{odds} = e^{\\hat{\\eta}}$，$\\hat{\\pi} = \\frac{\\text{odds}}{1 + \\text{odds}}$。`,
      answer: `<p><strong>（1）计算 odds 与概率：</strong></p>
<ul>
  <li>$\\hat{\\eta} = -2.0 + 0.6(3) - 0.5(2) = -2.0 + 1.8 - 1.0 = -1.2$。</li>
  <li>$\\text{odds} = e^{-1.2} \\approx \\mathbf{0.3012}$。</li>
  <li>$\\hat{\\pi} = \\frac{e^{-1.2}}{1 + e^{-1.2}} = \\frac{0.3012}{1.3012} \\approx \\mathbf{0.2315}$（约 $23.15\\%$）。</li>
</ul>
<p><strong>（2）$x_1$ 增加 2 单位的影响：</strong></p>
<ul>
  <li>对数优势变化量 $\\Delta \\hat{\\eta} = 0.6 \\times 2 = \\mathbf{+1.2}$；</li>
  <li>优势比 $\\text{OR} = e^{0.6 \\times 2} = e^{1.2} \\approx \\mathbf{3.320}$，即违约的 odds 变为原来的 <strong>$3.32$ 倍</strong>（注意：是 odds 乘以 $3.32$，而非概率乘以 $3.32$！）。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>精算或医学报告中经常出现把 <strong>优势比（Odds Ratio, OR）</strong> 误当成 <strong>相对风险（Relative Risk, RR $= \\pi_1 / \\pi_0$）</strong> 的错误。设对照组事件发生概率为 $\\pi_0$，处理组为 $\\pi_1$：<br>
（1）如果 $\\pi_0 = 0.01,\\ \\pi_1 = 0.02$（罕见事件），计算 OR 与 RR，它们相差大吗？<br>
（2）如果 $\\pi_0 = 0.40,\\ \\pi_1 = 0.60$（常见事件），计算 OR 与 RR；当 $\\pi_1 \\gt \\pi_0$ 时，OR 是倾向于高估还是低估 RR？</p>`,
      hint: `$\\mathrm{OR} = \\frac{\\pi_1 / (1 - \\pi_1)}{\\pi_0 / (1 - \\pi_0)} = \\mathrm{RR} \\cdot \\frac{1 - \\pi_0}{1 - \\pi_1}$。`,
      answer: `<p><strong>（1）罕见事件（$\\pi_0 = 0.01, \\pi_1 = 0.02$）：</strong></p>
<ul>
  <li>$\\mathrm{RR} = 0.02 / 0.01 = \\mathbf{2.00}$；</li>
  <li>$\\mathrm{OR} = \\frac{0.02/0.98}{0.01/0.99} = 2.00 \\times \\frac{0.99}{0.98} \\approx \\mathbf{2.02}$。两者非常接近（罕见病假设下 $\\mathrm{OR} \\approx \\mathrm{RR}$）。</li>
</ul>
<p><strong>（2）常见事件（$\\pi_0 = 0.40, \\pi_1 = 0.60$）：</strong></p>
<ul>
  <li>$\\mathrm{RR} = 0.60 / 0.40 = \\mathbf{1.50}$；</li>
  <li>$\\mathrm{OR} = \\frac{0.60/0.40}{0.40/0.60} = \\frac{1.5}{0.6667} = \\mathbf{2.25}$。</li>
</ul>
<p><strong>规律：</strong>由 $\\mathrm{OR} = \\mathrm{RR}\\cdot \\frac{1-\\pi_0}{1-\\pi_1}$ 可见，只要风险升高（$\\pi_1 \\gt \\pi_0$），就有 $\\frac{1-\\pi_0}{1-\\pi_1} \\gt 1$，因此 <strong>OR 总是夸大（高估）RR</strong>，基线概率越高夸大越严重。</p>`
    },
    {
      type: '方法对比',
      difficulty: '挑战',
      question: `<p>比较二项 GLM 的三种连接函数：<strong>Logit</strong>（$\\ln\\frac{\\pi}{1-\\pi}$）、<strong>Probit</strong>（$\\Phi^{-1}(\\pi)$）与 <strong>Complementary log-log (cloglog)</strong>（$\\ln[-\\ln(1-\\pi)]$）。<br>
（1）当 $\\eta = 0$ 时，三种连接各自对应的概率 $\\pi(0)$ 分别是多少？<br>
（2）哪两种连接关于 $\\pi = 0.5$ 对称，哪一种是不对称的？在什么数据形态下优先考虑 cloglog？</p>`,
      hint: `对于 cloglog，代入 $\\eta = 0$ 得 $-\\ln(1 - \\pi) = e^0 = 1 \\implies \\pi = 1 - e^{-1}$；再检查 $g(\\pi) + g(1-\\pi)$ 是否等于 0。`,
      answer: `<p><strong>（1）$\\eta = 0$ 处的概率：</strong></p>
<ul>
  <li>Logit：$\\pi(0) = \\frac{e^0}{1+e^0} = \\mathbf{0.50}$；</li>
  <li>Probit：$\\pi(0) = \\Phi(0) = \\mathbf{0.50}$；</li>
  <li>Cloglog：$\\pi(0) = 1 - \\exp(-e^0) = 1 - e^{-1} \\approx \\mathbf{0.6321}$。</li>
</ul>
<p><strong>（2）对称性与适用场景：</strong>Logit 与 Probit 均关于 $(0, 0.5)$ 中心对称（即 $\\pi(-\\eta) = 1 - \\pi(\\eta)$）；而 <strong>cloglog 是非对称的</strong>，它在 $\\pi$ 接近 $0$ 时上升平缓，在 $\\pi$ 接近 $1$ 时急剧冲向 $1$。cloglog 常用于具有偏态响应曲线的场景，以及与泊松生存/发生率模型的衔接（若事件发生次数服从均值为 $\\lambda = e^\\eta$ 的泊松分布，则"至少发生一次"的概率恰好是 $1 - e^{-\\lambda} = 1 - \\exp(-e^\\eta)$！）。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在 Logistic 回归 $\\pi(x) = \\frac{e^{\\beta_0 + \\beta_1 x}}{1 + e^{\\beta_0 + \\beta_1 x}}$ 中，请对概率 $\\pi(x)$ 关于 $x$ 求导，证明其边际概率效应为 $\\frac{d\\pi}{dx} = \\beta_1 \\pi(x)(1 - \\pi(x))$。由此回答：为什么在 Logistic 回归中不能像线性回归那样说"$x$ 每增加 1 单位，概率固定增加 $\\beta_1$ 个百分点"？$x$ 的边际概率影响在何处最大、何处最小？</p>`,
      hint: `对 $\\pi(x) = (1 + e^{-(\\beta_0 + \\beta_1 x)})^{-1}$ 用链式法则求导。`,
      answer: `<p><strong>求导证明：</strong>记 $\\eta = \\beta_0 + \\beta_1 x$，则 $\\pi = (1 + e^{-\\eta})^{-1}$：</p>
<div class="math-display">$$\\frac{d\\pi}{dx} = \\frac{d\\pi}{d\\eta}\\frac{d\\eta}{dx} = \\frac{e^{-\\eta}}{(1 + e^{-\\eta})^2} \\cdot \\beta_1 = \\frac{1}{1+e^{-\\eta}} \\cdot \\frac{e^{-\\eta}}{1+e^{-\\eta}} \\cdot \\beta_1 = \\beta_1 \\pi(1 - \\pi)$$</div>
<p><strong>解释：</strong>边际概率变化率 $\\beta_1 \\pi(1-\\pi)$ <strong>依赖于当前所在的概率水平 $\\pi$</strong>（非恒定）。因为二次函数 $\\pi(1-\\pi)$ 在 $\\pi = 0.5$ 时取得最大值 $0.25$，而在 $\\pi \\to 0$ 或 $\\pi \\to 1$ 的两端尾部趋近于 $0$，所以自变量对概率的绝对拉动作用在中间不确定区（$\\pi \\approx 0.5$）最显著（最大斜率约 $\\beta_1 / 4$），在极端高/低概率区趋于饱和平缓。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>在用软件拟合 Logistic 回归时，如果数据集中存在一个阈值 $x_0$，使得所有 $x_i \\gt x_0$ 的观测全部为 $Y_i = 1$、所有 $x_i \\lt x_0$ 的观测全部为 $Y_i = 0$（即<strong>完全分离 Complete Separation</strong>）。请问极大似然估计 $\\hat{\\beta}_1$ 会出现什么现象？软件为什么往往会报"不收敛"或极巨的标准误？</p>`,
      hint: `回顾 Logistic 对数似然 $\\ell(\\beta) = \\sum [y_i \\ln \\pi_i + (1-y_i)\\ln(1-\\pi_i)]$：要让所有 $y_i=1$ 处 $\\pi_i \\to 1$、所有 $y_i=0$ 处 $\\pi_i \\to 0$，斜率 $\\beta_1$ 想要趋向哪里？`,
      answer: `<p><strong>现象（MLE 发散至无穷大）：</strong>在完全分离下，只要令 $\\beta_1 \\to +\\infty$（且令 $\\beta_0 = -\\beta_1 x_0$），就能让 $x_i \\gt x_0$ 处的预测概率 $\\pi_i \\to 1$、$x_i \\lt x_0$ 处的 $\\pi_i \\to 0$，从而使对数似然 $\\ell$ 无限逼近理论上限 $0$。</p>
<p>因此<strong>有限的极大似然估计根本不存在</strong>！迭代算法（IRLS）在追求 $\\ell \\to 0$ 的过程中会把 $\\hat{\\beta}_1$ 推向越来越大的数值，对应的曲线变成垂直阶跃函数，同时曲率（信息矩阵）趋于 0 导致其逆矩阵（标准误）爆炸，最终触发不收敛警告或无效的超大标准误。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知同一份二元分类数据集分别拟合了 Logit 模型和 Probit 模型。在某数据集上，Probit 模型给出的系数估计为 $\\hat{\\beta}_{1, \\text{probit}} = 0.50$。根据两种链接函数在中心点 $\\eta = 0$ 处的斜率比（或潜变量标准差之比 $\\pi/\\sqrt{3}$ vs $1$），请估算对应的 Logit 系数 $\\hat{\\beta}_{1, \\text{logit}}$ 大约在什么范围？（提示：标准正态密度 $\\phi(0) = \\frac{1}{\\sqrt{2\\pi}} \\approx 0.3989$）。</p>`,
      hint: `在 $\\pi = 0.5$（$\\eta = 0$）处，Logit 斜率为 $0.25 \\beta_{\\text{logit}}$，Probit 斜率为 $\\phi(0)\\beta_{\\text{probit}} \\approx 0.40\\beta_{\\text{probit}}$。`,
      answer: `<p>令两种模型在中心点 $\\pi = 0.5$（$\\eta = 0$）处对概率的边际斜率近似相等：</p>
<div class="math-display">$$0.25\\,\\hat{\\beta}_{1, \\text{logit}} \\approx \\phi(0)\\,\\hat{\\beta}_{1, \\text{probit}} \\approx 0.3989\\,\\hat{\\beta}_{1, \\text{probit}}$$</div>
<p>由此得常用经验换算关系 $\\hat{\\beta}_{\\text{logit}} \\approx 1.6\\,\\hat{\\beta}_{\\text{probit}}$（若按潜变量方差对齐，即标准 Logistic 分布标准差 $\\pi/\\sqrt{3} \\approx 1.814$，则为 $1.6 \\sim 1.8$ 倍）。</p>
<p>代入 $\\hat{\\beta}_{1, \\text{probit}} = 0.50$，对应的 Logit 系数大约在 $0.50 \\times 1.6 = \\mathbf{0.80}$ 到 $0.50 \\times 1.81 = \\mathbf{0.91}$ 之间。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>下表统计了某种新安全驾驶辅助系统（$x = 1$ 安装， $x = 0$ 未安装）与年度事故发生情况（$Y = 1$ 发生事故，$Y = 0$ 未发生）的 $2 \\times 2$ 样本频数：</p>
<table>
  <thead><tr><th>组别</th><th>$Y = 1$（事故）</th><th>$Y = 0$（无事故）</th></tr></thead>
  <tbody>
    <tr><td>未安装 ($x = 0$)</td><td>$40$</td><td>$160$</td></tr>
    <tr><td>已安装 ($x = 1$)</td><td>$15$</td><td>$185$</td></tr>
  </tbody>
</table>
<p>若拟合饱和模型 $\\ln\\left(\\frac{\\pi}{1-\\pi}\\right) = \\beta_0 + \\beta_1 x$，请直接求出 MLE 估计 $\\hat{\\beta}_0$、$\\hat{\\beta}_1$，并验证 $e^{\\hat{\\beta}_1}$ 恰好等于该列联表的样本优势比（OR）。</p>`,
      hint: `因为这是包含截距与 0/1 哑变量的饱和模型，每组的拟合概率 $\\hat{\\pi}_x$ 就等于该组的样本比例！`,
      answer: `<p>对于单二元特征 $x \\in \\{0, 1\\}$ 的 Logistic 回归，模型有 2 个参数拟合 2 组独立二项观测（饱和拟合），故各组拟合概率等于经验比例：</p>
<ul>
  <li>$x = 0$ 组：$\\hat{\\pi}_0 = \\frac{40}{200} = 0.20$，$\\text{odds}_0 = \\frac{40}{160} = 0.25$，故 $\\hat{\\beta}_0 = \\ln(0.25) = -\\ln 4 \\approx \\mathbf{-1.3863}$。</li>
  <li>$x = 1$ 组：$\\hat{\\pi}_1 = \\frac{15}{200} = 0.075$，$\\text{odds}_1 = \\frac{15}{185} = \\frac{3}{37} \\approx 0.08108$。</li>
  <li>由于 $\\hat{\\beta}_0 + \\hat{\\beta}_1 = \\ln(\\text{odds}_1)$，得：
  <div class="math-display">$$\\hat{\\beta}_1 = \\ln\\left(\\frac{\\text{odds}_1}{\\text{odds}_0}\\right) = \\ln\\left(\\frac{15/185}{40/160}\\right) = \\ln\\left(\\frac{15 \\times 160}{40 \\times 185}\\right) = \\ln\\left(\\frac{12}{37}\\right) \\approx \\mathbf{-1.1260}$$</div></li>
</ul>
<p>显然 $e^{\\hat{\\beta}_1} = \\frac{12}{37} \\approx 0.3243$，精确等于列联表的样本优势比 $\\mathrm{OR}$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>第 12 章最后区分了处理多分类响应（超过 2 个类别）的两大类情境：<strong>12.2 名义响应（Nominal Response）</strong>与 <strong>12.3 有序响应（Ordinal Response）</strong>。请举例区分名义变量与有序变量，并解释为何对有序分类响应（如信用评级 AAA / AA / A / B）通常更推荐累积 logit 模型而不是直接套用普通多项 logit 模型？</p>`,
      hint: `有序类别之间存在天然的等级大小顺序（$\\Pr(Y \\le c)$ 有意义），若用名义模型会丢失什么信息？`,
      answer: `<p><strong>类别区分：</strong></p>
<ul>
  <li><strong>名义响应：</strong>类别间无固有顺序（如交通方式：公交/地铁/驾车/步行），常用多项 logit（以某类为基准分别建模）。</li>
  <li><strong>有序响应：</strong>类别有明确等级次序（如保单风控评级：低/中/高风险，或信用评级），通常使用累积 logit（proportional odds）模型，对累积概率 $\\Pr(Y \\le j)$ 建模。</li>
</ul>
<p><strong>有序模型的优势：</strong>如果对有序变量硬套普通多项 logit 模型，会丢弃"等级排序"这一结构信息，需要为每两个类别估计一套独立的斜率向量（参数过多、方差变大，且可能失去单调解释性）；而累积 logit 仅需一套共享斜率系数配合递增截距即可高效利用序次信息。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在极不平衡的保险欺诈识别数据集（欺诈占比 $1\\%$，正常占比 $99\\%$）上使用 Logistic 回归时，如果直接以默认阈值 $\\hat{\\pi} \\ge 0.5$ 作为判定欺诈的标准，往往发现模型几乎把所有样本都判为正常（查全率为 0）。这说明 Logistic 回归自身失效了吗？应如何正确使用输出？</p>`,
      hint: `Logistic 回归的核心输出是校准概率 $\\hat{\\pi}$ 还是硬分类标签？不同错分代价下的 Bayes 最优阈值还是 $0.5$ 吗？`,
      answer: `<p>这<strong>并非 Logistic 回归失效</strong>，而是误把默认分类阈值 $0.5$ 当成了万能规则：</p>
<ul>
  <li>Logistic 回归输出的是后验概率估计 $\\hat{\\pi}_i$。当基线事件率仅 $1\\%$ 时，即使高风险样本的欺诈概率提升到了 $15\\%$（已经是均值的 15 倍！），仍远低于 $0.5$。</li>
  <li><strong>正确用法：</strong>结合业务错分成本（漏掉一个欺诈赔案的损失远高于误核查一次正常理赔的人力成本），下调分类阈值（如设为 $0.05$ 或 $0.10$），或直接以 $\\hat{\\pi}_i$ 排序配合 ROC/AUC 决定人工审核优先级。</li>
</ul>`
    }
  ],

  13: [
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某车险理赔次数（年出险频率）的泊松对数连接 GLM 拟合结果为：</p>
<div class="math-display">$$\\ln \\hat{\\mu}_i = -2.10 + 0.30 x_{i1} - 0.20 x_{i2}$$</div>
<p>其中 $x_{i1}$ 为过去三年违章次数，$x_{i2}$ 为无赔款优待等级。现有两位投保人 A（$x_1 = 1, x_2 = 2$）与 B（$x_1 = 3, x_2 = 1$），均投保满 1 个保单年度。请计算：<br>
（1）投保人 A 的期望理赔次数 $\\hat{\\mu}_A$；<br>
（2）不单独算 $\\hat{\\mu}_B$，直接利用倍比关系 $\\frac{\\mathbb{E}[y_B]}{\\mathbb{E}[y_A]}$ 计算 B 的期望出险频率是 A 的多少倍；<br>
（3）假设 A 的实际理赔次数服从均值等于 $\\hat{\\mu}_A$ 的泊松分布，A 在一年内至少出险 1 次的概率是多少？</p>`,
      hint: `（2）$\\frac{\\mu_B}{\\mu_A} = \\exp\\big(\\beta_1(x_{B1}-x_{A1}) + \\beta_2(x_{B2}-x_{A2})\\big)$；（3）$\\Pr(Y \\ge 1) = 1 - e^{-\\hat{\\mu}_A}$。`,
      answer: `<p><strong>（1）投保人 A 的期望出险次数：</strong></p>
<div class="math-display">$$\\ln \\hat{\\mu}_A = -2.10 + 0.30(1) - 0.20(2) = -2.20 \\implies \\hat{\\mu}_A = e^{-2.20} \\approx \\mathbf{0.1108}$$</div>
<p><strong>（2）B 相对 A 的期望倍数：</strong>B 比 A 多 $2$ 次违章（$\\Delta x_1 = +2$）、少 $1$ 级优待（$\\Delta x_2 = -1$）：</p>
<div class="math-display">$$\\frac{\\hat{\\mu}_B}{\\hat{\\mu}_A} = \\exp\\big(0.30 \\times 2 + (-0.20) \\times (-1)\\big) = e^{0.80} \\approx \\mathbf{2.2255}$$</div>
<p>即 B 的预期出险频率是 A 的 $2.23$ 倍（可验证 $\\hat{\\mu}_B = e^{-1.40} \\approx 0.2466$）。</p>
<p><strong>（3）A 至少出险 1 次的概率：</strong>$1 - \\Pr(Y_A = 0) = 1 - e^{-0.1108} \\approx \\mathbf{10.49\\%}$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>在泊松计数回归中处理不同风险暴露量 $E_i$（例如保单 A 承保 1.0 年、保单 B 仅承保 0.25 年）时，标准做法是引入<strong>偏移量（Offset）</strong>：$\\ln \\mu_i = \\ln E_i + \\sum_{j=0}^k \\beta_j X_{ij}$。<br>
（1）为什么偏移量 $\\ln E_i$ 的回归系数必须<strong>强制固定为 1</strong>，而不能像普通自变量那样放进回归里自由估计一个斜率 $\\gamma \\ln E_i$？<br>
（2）如果某投保人的暴露度 $E_i = 0.25$ 年，线性预测子 $\\sum \\hat{\\beta}_j X_{ij} = -1.6$，其在该 0.25 年内的期望出险次数是多少？</p>`,
      hint: `把公式改写成索赔率 $\\mu_i / E_i = \\exp(\\boldsymbol{\\beta}'\\boldsymbol{X}_i)$！如果系数是自由参数 $\\gamma$，则假设 $\\mu_i \\propto E_i^\\gamma$ 意味着什么？`,
      answer: `<p><strong>（1）系数固定为 1 的原因：</strong>在恒定时间风险率假设下，期望理赔次数应与承保暴露期长短严格成正比，即对每单位暴露度的<strong>理赔频率（claim rate）</strong>满足 $\\frac{\\mu_i}{E_i} = \\exp(\\boldsymbol{\\beta}'\\boldsymbol{X}_i)$。两边取对数自然得到 $\\ln \\mu_i = 1 \\cdot \\ln E_i + \\boldsymbol{\\beta}'\\boldsymbol{X}_i$。</p>
<p>若把 $\\ln E_i$ 当成普通变量估计斜率 $\\gamma \\neq 1$，意味着 $\\mu_i \\propto E_i^\\gamma$（例如把一张 1 年保单拆成两张半年保单会使预期总理赔数改变），这违背了风险暴露的可加性原则（除非专门想检验跨期的非线性时间效应）。</p>
<p><strong>（2）数值计算：</strong>$\\hat{\\mu}_i = E_i \\cdot \\exp(\\boldsymbol{\\hat{\\beta}}'\\boldsymbol{X}_i) = 0.25 \\times e^{-1.6} \\approx 0.25 \\times 0.2019 = \\mathbf{0.0505}$ 次。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>对 $n = 23$ 条保单记录拟合含 $k = 2$ 个自变量（含截距）的泊松 GLM，算得 Pearson 卡方统计量 $\\sum_{i=1}^{23} \\frac{(y_i - \\hat{\\mu}_i)^2}{\\hat{\\mu}_i} = 56.0$。请：<br>
（1）计算过度离散参数估计 $\\hat{\\phi}$；<br>
（2）为什么使用这种仅修正方差 $\\mathrm{Var}(y_i) = \\phi \\mu_i$ 的拟泊松方法后，有时不得不转向负二项回归（Negative Binomial）？并说明当负二项分布写为 $\\mu = \\frac{r(1-p)}{p},\\ \\mathrm{Var}(Y) = \\phi\\mu$（$\\phi = 1/p$）时，若某群体均值 $\\mu = 3$、方差 $\\mathrm{Var}(Y) = 12$，对应的参数 $\\phi, p, r$ 各是多少？</p>`,
      hint: `（1）分母自由度 $n - k - 1 = 20$；（2）先由 $\\mathrm{Var}(Y) = \\phi \\mu$ 解 $\\phi$ 和 $p = 1/\\phi$，再代回 $\\mu = r(1-p)/p$ 解 $r$。`,
      answer: `<p><strong>（1）计算 $\\hat{\\phi}$：</strong>自由度为 $n - k - 1 = 23 - 2 - 1 = 20$：</p>
<div class="math-display">$$\\hat{\\phi} = \\frac{56.0}{20} = \\mathbf{2.80}$$</div>
<p><strong>（2）转向负二项的原因与参数求解：</strong></p>
<ul>
  <li>拟泊松方差修正 $\\mathrm{Var}(y_i) = \\phi \\mu_i$ 只设定了一阶矩与二阶矩的关系，当 $\\phi \\neq 1$ 时通常<strong>不存在对应的精确概率分布（PMF）</strong>，因而无法写全对数似然、也无法直接用 AIC/BIC 或生成完整预测概率分布（比如预测 $P(Y=0)$ 或止损再保险赔付）。</li>
  <li>对于给定的负二项分布：由 $12 = \\phi \\times 3$ 得 $\\phi = \\mathbf{4}$，从而 $p = \\frac{1}{\\phi} = \\mathbf{0.25}$。代回均值公式 $3 = \\frac{r(1 - 0.25)}{0.25} = 3r$，解得 $r = \\mathbf{1}$。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在零膨胀泊松模型（ZIP）中，以概率 $\\pi_i$ 从退化在 0 处的点分布产生结构性零，以概率 $1 - \\pi_i$ 从均值为 $\\mu_i$ 的泊松分布 $\\text{Poisson}(\\mu_i)$ 中抽样。请利用全期望公式与全方差公式（Law of Total Variance），严格推导证明：</p>
<div class="math-display">$$\\mathbb{E}[y_i] = (1 - \\pi_i)\\mu_i,\\qquad \\mathrm{Var}(y_i) = (1 - \\pi_i)\\mu_i + \\mu_i^2 \\pi_i (1 - \\pi_i)$$</div>
<p>并解释为什么当 $\\pi_i \\in (0, 1)$ 且 $\\mu_i \\gt 0$ 时，ZIP 模型必然呈现出过度离散（$\\mathrm{Var}(y_i) \\gt \\mathbb{E}[y_i]$）？</p>`,
      hint: `引入潜指示变量 $Z_i \\in \\{0, 1\\}$（$Z_i = 1$ 概率为 $1 - \\pi_i$ 时来自泊松分布；$Z_i = 0$ 概率为 $\\pi_i$ 时恒取 0），计算 $\\mathbb{E}[y_i \\mid Z_i]$ 与 $\\mathrm{Var}(y_i \\mid Z_i)$。`,
      answer: `<p><strong>推导：</strong>设潜指示变量 $Z_i = 0$（结构性零，概率 $\\pi_i$）与 $Z_i = 1$（泊松抽样，概率 $1 - \\pi_i$）。则条件期望与条件方差分别为：</p>
<ul>
  <li>$\\mathbb{E}[y_i \\mid Z_i] = \\mu_i Z_i$；</li>
  <li>$\\mathrm{Var}(y_i \\mid Z_i) = \\mu_i Z_i$（因为 $Z_i=0$ 时方差为 0，$Z_i=1$ 时为泊松方差 $\\mu_i$）。</li>
</ul>
<p>由全期望公式得：</p>
<div class="math-display">$$\\mathbb{E}[y_i] = \\mathbb{E}[\\mu_i Z_i] = (1 - \\pi_i)\\mu_i$$</div>
<p>由全方差公式 $\\mathrm{Var}(y_i) = \\mathbb{E}[\\mathrm{Var}(y_i \\mid Z_i)] + \\mathrm{Var}(\\mathbb{E}[y_i \\mid Z_i])$ 得：</p>
<div class="math-display">$$\\mathrm{Var}(y_i) = (1 - \\pi_i)\\mu_i + \\mu_i^2 \\mathrm{Var}(Z_i) = (1 - \\pi_i)\\mu_i + \\mu_i^2 \\pi_i(1 - \\pi_i)$$</div>
<p>因为 $\\pi_i \\in (0, 1)$ 且 $\\mu_i \\gt 0$，附加项 $\\mu_i^2 \\pi_i (1 - \\pi_i) \\gt 0$，故恒有 $\\mathrm{Var}(y_i) \\gt \\mathbb{E}[y_i]$，必然表现出过度离散。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某车险子群体的理赔次数符合零膨胀泊松（ZIP）模型，其中结构性零（从不开车的保单）比例为 $\\pi = 0.25$，实际开车群体的理赔均值 $\\mu = 2.0$。<br>
（1）计算该群体观测到 $0$ 次理赔的总概率 $\\Pr(Y = 0)$，其中多少来自"结构性零"、多少来自"泊松抽样零"？<br>
（2）计算该 ZIP 模型的总体均值 $\\mathbb{E}[Y]$ 与方差 $\\mathrm{Var}(Y)$；如果错误地用普通泊松分布去拟合这个总体均值，会低估多少方差？</p>`,
      hint: `$h(0) = e^{-2} \\approx 0.1353$；套用 $\\Pr(Y=0) = \\pi + (1-\\pi)h(0)$。`,
      answer: `<p><strong>（1）零概率拆分：</strong>泊松成分零概率 $h(0) = e^{-2} \\approx 0.1353$。</p>
<ul>
  <li>结构性零贡献：$\\pi = \\mathbf{0.2500}$；</li>
  <li>抽样零贡献：$(1 - \\pi)h(0) = 0.75 \\times 0.1353 \\approx \\mathbf{0.1015}$；</li>
  <li>总零概率：$\\Pr(Y = 0) = 0.2500 + 0.1015 = \\mathbf{0.3515}$。</li>
</ul>
<p><strong>（2）均值与方差：</strong></p>
<ul>
  <li>$\\mathbb{E}[Y] = (1 - 0.25) \\times 2.0 = \\mathbf{1.50}$；</li>
  <li>$\\mathrm{Var}(Y) = 1.50 + 2.0^2 \\times 0.25 \\times 0.75 = 1.50 + 0.75 = \\mathbf{2.25}$。</li>
</ul>
<p>如果误用同均值（$\\lambda = 1.50$）的普通泊松分布，其预期方差仅为 $1.50$（低估了 $33.3\\%$），同时预期零概率 $e^{-1.5} \\approx 0.2231$ 也远低于真实的 $0.3515$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p><strong>零膨胀模型（Zero-Inflated, ZIP）</strong>与<strong>栅栏模型（Hurdle model）</strong>都常用于处理大量零值，但它们对"0"的生成机制假设截然不同。请深入对比两者的机制差异，并回答：<br>
（1）哪一种模型把所有的 0 全部归因于同一个"门控过程"？<br>
（2）在 Hurdle 模型中，为什么它可以刻画<strong>欠离散（underdispersion）</strong>（即 $\\mathrm{Var}(y_i) \\lt \\mathbb{E}[y_i]$），而 ZIP 却永远不能？</p>`,
      hint: `观察 Hurdle 方差公式中的因子 $k(1 - k)\\mu_i^2$，其中 $k = \\frac{1 - \\pi}{1 - h(0)}$！什么时候 $k \\gt 1$？`,
      answer: `<p><strong>机制差异：</strong></p>
<ul>
  <li><strong>ZIP（两类混合零）：</strong>0 有两个来源——"不活跃群体的结构性零"（$\\pi$）以及"活跃群体碰巧未出险的抽样零"（$(1-\\pi)h(0)$）。</li>
  <li><strong>Hurdle（两阶段栅栏）：</strong>所有的 0 完全由第一道门控决定（概率为 $\\pi$）；一旦跨过栅栏进入正计数区域（$j \\gt 0$），计数严格来自<strong>零截断分布</strong> $h(j)/(1-h(0))$（不再产生任何 0）。</li>
</ul>
<p><strong>（2）Hurdle 刻画欠离散的能力：</strong>由教材 Hurdle 泊松公式 $\\mathrm{Var}(y_i) = \\mathbb{E}[y_i] + k(1-k)\\mu_i^2$（其中 $k = \\frac{1-\\pi}{1-h(0)}$）：</p>
<ul>
  <li>若观测到的零比例 $\\pi$ <strong>小于</strong>纯泊松期望零比例 $h(0)$（即零值偏少，如零缺失），则 $1 - \\pi \\gt 1 - h(0) \\implies k \\gt 1$，从而 $k(1-k)\\mu_i^2 \\lt 0$，出现 $\\mathrm{Var}(y_i) \\lt \\mathbb{E}[y_i]$（<strong>欠离散</strong>）；</li>
  <li>若 $\\pi \\gt h(0)$（零膨胀），则 $k \\lt 1$，呈现过度离散。而 ZIP 总是额外掺入零点，无法减少零值，因此永远只能过度离散。</li>
</ul>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>已知一个泊松栅栏模型（Hurdle Poisson）的零点概率为 $\\pi = 0.40$，基础泊松参数 $\\mu = 1.5$（其中 $e^{-1.5} \\approx 0.2231$）。请计算：<br>
（1）归一化缩放因子 $k = \\frac{1 - \\pi}{1 - h(0)}$；<br>
（2）观测取值为 $y = 1$ 的概率 $\\Pr(Y = 1)$；<br>
（3）该 Hurdle 模型的均值 $\\mathbb{E}[Y]$ 与方差 $\\mathrm{Var}(Y)$。</p>`,
      hint: `先算 $h(0) = e^{-1.5}$ 与 $h(1) = 1.5 e^{-1.5}$，再代入教材公式。`,
      answer: `<p><strong>（1）归一化因子 $k$：</strong>$h(0) = e^{-1.5} \\approx 0.2231$，故：</p>
<div class="math-display">$$k = \\frac{1 - 0.40}{1 - 0.2231} = \\frac{0.60}{0.7769} \\approx \\mathbf{0.7723}$$</div>
<p><strong>（2）$\\Pr(Y = 1)$：</strong>$h(1) = 1.5 e^{-1.5} \\approx 0.3347$，故 $\\Pr(Y = 1) = k\\,h(1) \\approx 0.7723 \\times 0.3347 \\approx \\mathbf{0.2585}$。</p>
<p><strong>（3）均值与方差：</strong></p>
<ul>
  <li>$\\mathbb{E}[Y] = k\\mu = 0.7723 \\times 1.5 \\approx \\mathbf{1.1585}$；</li>
  <li>$\\mathrm{Var}(Y) = k\\mu + k(1-k)\\mu^2 = 1.1585 + 0.7723 \\times (1 - 0.7723) \\times 1.5^2 \\approx 1.1585 + 0.3957 = \\mathbf{1.5542}$。</li>
</ul>
<p>可见因 $\\pi = 0.40 \\gt h(0) = 0.2231$（$k \\lt 1$），方差 $1.5542 \\gt$ 均值 $1.1585$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在异质性泊松模型（Heterogeneity / Random Effects model）中，假定条件分布为 $y_i \\mid \\alpha_i \\sim \\text{Poisson}(\\lambda_i)$，其中 $\\ln \\lambda_i = \\alpha_i + \\boldsymbol{\\beta}'\\boldsymbol{x}_i$，且令 $\\mu_i = e^{\\boldsymbol{\\beta}'\\boldsymbol{x}_i}$。<br>
（1）为什么参数可识别性要求设定 $\\mathbb{E}[e^{\\alpha_i}] = 1$（而非 $\\mathbb{E}[\\alpha_i] = 0$）？<br>
（2）利用全期望和全方差公式证明：$\\mathbb{E}[y_i] = \\mu_i$ 且 $\\mathrm{Var}(y_i) = \\mu_i + \\mu_i^2\\,\\mathrm{Var}(e^{\\alpha_i})$。</p>`,
      hint: `$\\lambda_i = \\mu_i e^{\\alpha_i}$；将随机变量 $U_i = e^{\\alpha_i}$ 代入 $\\mathbb{E}[y_i \\mid \\alpha_i] = \\mathrm{Var}(y_i \\mid \\alpha_i) = \\mu_i U_i$。`,
      answer: `<p><strong>（1）可识别性原因：</strong>记 $U_i = e^{\\alpha_i}$，则条件均值 $\\lambda_i = \\mu_i U_i$，从而无条件均值 $\\mathbb{E}[y_i] = \\mu_i \\mathbb{E}[U_i] = e^{\\beta_0 + \\ln \\mathbb{E}[e^{\\alpha_i}] + \\dots}$。如果不限制 $\\mathbb{E}[e^{\\alpha_i}] = 1$，任意把 $\\alpha_i$ 平移常数 $c$ 同时把截距 $\\beta_0$ 减去 $c$ 会得到完全相同的模型，截距 $\\beta_0$ 无法唯一确定（注意若只要求 $\\mathbb{E}[\\alpha_i] = 0$，由于 $\\mathbb{E}[e^{\\alpha_i}] \\gt 1$ 会混进截距里）。</p>
<p><strong>（2）均值与方差推导：</strong>在 $\\mathbb{E}[e^{\\alpha_i}] = 1$ 下：</p>
<ul>
  <li>$\\mathbb{E}[y_i] = \\mathbb{E}[\\mathbb{E}(y_i \\mid \\alpha_i)] = \\mathbb{E}[\\mu_i e^{\\alpha_i}] = \\mu_i \\mathbb{E}[e^{\\alpha_i}] = \\mu_i$。</li>
  <li>$\\mathrm{Var}(y_i) = \\mathbb{E}[\\mathrm{Var}(y_i \\mid \\alpha_i)] + \\mathrm{Var}(\\mathbb{E}[y_i \\mid \\alpha_i]) = \\mathbb{E}[\\mu_i e^{\\alpha_i}] + \\mathrm{Var}(\\mu_i e^{\\alpha_i}) = \\mu_i + \\mu_i^2\\,\\mathrm{Var}(e^{\\alpha_i})$。</li>
</ul>
<p>（当 $e^{\\alpha_i} \\sim \\text{Gamma}$ 且均值为 1 时，边际分布恰好导出常见的负二项分布 NB2，方差形式为 $\\mu_i + a\\mu_i^2$）。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>对比处理未观测异质性的两种混合模型：<strong>连续异质性模型（Heterogeneity models，如 Gamma-Poisson / Lognormal-Poisson）</strong>与<strong>离散潜变量混合模型（Latent class models，Finite Mixture of Poissons）</strong>。两者在精算解释与数值计算上各有什么特点？</p>`,
      hint: `思考前者把异质性当作连续个人风险偏好因子，后者假定总体由少数几个离散子群体构成；回顾教材第 13.3 节对 Latent models 计算问题的评价。`,
      answer: `<p><strong>连续异质性模型：</strong>假设每个个体自带一个连续分布的未观测风险倍率 $e^{\\alpha_i}$（如好司机/坏司机连续谱），能自然导出光滑的过度离散（如负二项解析解），计算相对稳定。</p>
<p><strong>离散潜变量模型（Latent models）：</strong>假设总体由 $M$ 个不可观测的离散子群（如"低风险/高风险两类司机"）按概率混合而成，每个子群内部服从各自的泊松模型。虽然同样能解释过度离散且具有群体聚类直觉，但在使用 EM 算法或 MLE 估计时，似然函数往往是非凹的，存在<strong>多个局部极大值（多极值）和收敛缓慢</strong>的计算困难。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>某车险理赔次数数据集的样本均值是 $0.35$，样本方差是 $0.92$，其中 $78\\%$ 的保单理赔次数为 $0$。精算师仅拟合普通泊松回归后发现严重过度离散（$\\hat{\\phi} = 2.6$）。请列举至少 <strong>3 种可能导致这种现象的真实数据机制</strong>，并说明单纯使用"仅调大 $\\phi$ 的拟泊松"和选用"负二项 / ZIP / Hurdle 模型"在实际业务需求上的取舍。</p>`,
      hint: `回顾 13.2 与 13.3 的各种计数响应模型：遗漏异质因子、结构性零（不驾车人群）、或者正数与零的生成机制不同。`,
      answer: `<p><strong>三种常见产生机制：</strong></p>
<ol>
  <li><strong>未观测到的个人风险异质性（Heterogeneity）：</strong>保单间存在未记录的驾驶习惯、路段风险差异（适合负二项或随机效应模型）。</li>
  <li><strong>结构性零膨胀（Zero-Inflation）：</strong>部分投保人实际未上路或因免赔额放弃小额报案（适合 ZIP 模型）。</li>
  <li><strong>门控两阶段决策（Hurdle）：</strong>出险（或报案）门槛与出险后次数的决定因素完全不同（适合 Hurdle 模型）。</li>
</ol>
<p><strong>模型取舍：</strong>若只关心各个风险因子的平均出险率及其标准误推断，拟泊松足够且稳健；但如果需要<strong>预测零理赔概率</strong>（如无赔款优待 NCB 精算模拟）或需要用 <strong>AIC/BIC</strong> 比较模型，必须选用拥有完整概率分布的负二项、ZIP 或 Hurdle 模型。</p>`
    }
  ],

  14: [
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某汽车险按车龄分为 3 组，拟合了含截距与对数连接的泊松回归模型，得到各组实际理赔次数 $y_i$ 与模型预测均值 $\\hat{y}_i$ 如下：组 1（$y_1=12, \\hat{y}_1=10$）；组 2（$y_2=18, \\hat{y}_2=20$）；组 3（$y_3=30, \\hat{y}_3=30$）。请：<br>
（1）先验证 $\\sum y_i = \\sum \\hat{y}_i$ 是否成立；<br>
（2）分别利用定义式 $Q = \\sum \\frac{(y_i - \\hat{y}_i)^2}{\\hat{y}_i}$ 与简化式 $Q = \\sum \\frac{y_i^2}{\\hat{y}_i} - \\sum y_i$ 计算皮尔逊卡方统计量 $Q$；<br>
（3）计算该泊松模型的偏差（Deviance）$D$（提示：$\\ln 1.2 \\approx 0.18232,\\ \\ln 0.9 \\approx -0.10536$）。</p>`,
      hint: `含截距与 log 连接下，泊松 Deviance 简化为 $2\\sum y_i \\ln(y_i / \\hat{y}_i)$！`,
      answer: `<p><strong>（1）总和平衡验证：</strong>$\\sum y_i = 12 + 18 + 30 = 60$，$\\sum \\hat{y}_i = 10 + 20 + 30 = 60$，严格相等。</p>
<p><strong>（2）皮尔逊卡方 $Q$：</strong></p>
<ul>
  <li>定义式：$Q = \\frac{(12-10)^2}{10} + \\frac{(18-20)^2}{20} + \\frac{(30-30)^2}{30} = 0.40 + 0.20 + 0 = \\mathbf{0.60}$。</li>
  <li>简化式：$Q = \\left(\\frac{144}{10} + \\frac{324}{20} + \\frac{900}{30}\\right) - 60 = (14.4 + 16.2 + 30.0) - 60 = 60.6 - 60 = \\mathbf{0.60}$，完全一致。</li>
</ul>
<p><strong>（3）泊松偏差 $D$：</strong>因 $\\sum (y_i - \\hat{y}_i) = 0$：</p>
<div class="math-display">$$D = 2\\left(12\\ln\\frac{12}{10} + 18\\ln\\frac{18}{20} + 30\\ln 1\\right) = 2\\big(12(0.18232) + 18(-0.10536)\\big) = 2(2.1878 - 1.8965) \\approx \\mathbf{0.5827}$$</div>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某研究团队用同一数据集比较两个嵌套 Logistic 回归模型：受限模型（4 个参数）最大对数似然 $\\tilde{\\ell} = -142.5$；全模型增加 3 个交互项后（共 7 个参数）最大对数似然升至 $\\hat{\\ell} = -137.0$。已知临界值 $\\chi^2_{0.95}(3) = 7.815$。请：<br>
（1）计算似然比检验统计量 $LRT$ 并在 $\\alpha = 0.05$ 下做出检验结论；<br>
（2）分别用 AIC 与 BIC（设样本量 $n = 100,\\ \\ln 100 \\approx 4.605$）判断全模型是否优于受限模型。</p>`,
      hint: `$LRT = 2(\\hat{\\ell} - \\tilde{\\ell})$；AIC 要求 $2\\Delta \\ell \\gt 2q$，BIC 要求 $2\\Delta \\ell \\gt q\\ln n$。`,
      answer: `<p><strong>（1）似然比检验：</strong>增加参数个数 $q = 7 - 4 = 3$：</p>
<div class="math-display">$$LRT = 2\\big((-137.0) - (-142.5)\\big) = 2 \\times 5.5 = \\mathbf{11.0}$$</div>
<p>因 $LRT = 11.0 \\gt \\chi^2_{0.95}(3) = 7.815$，在 $5\\%$ 水平下<strong>拒绝受限模型</strong>，认为新增的 3 个交互项整体显著。</p>
<p><strong>（2）AIC 与 BIC 判定：</strong>两倍对数似然增量 $2\\Delta\\ell = 11.0$：</p>
<ul>
  <li><strong>AIC：</strong>门槛为 $2q = 6.0$。因为 $11.0 \\gt 6.0$（$\\Delta AIC = -5.0$），<strong>AIC 选择全模型</strong>。</li>
  <li><strong>BIC：</strong>门槛为 $q\\ln n = 3 \\times 4.605 = 13.815$。因为 $11.0 \\lt 13.815$（$\\Delta BIC = +2.815$），<strong>BIC 仍选择受限模型</strong>。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>解释 GLM 中的<strong>饱和模型（Saturated model）</strong>、<strong>尺度化偏差（Scaled deviance $D^*$）</strong>与<strong>偏差（Deviance $D$）</strong>三者的概念关系。<br>
（1）为什么正态回归的 Deviance 恰好等于残差平方和 $SSE$？<br>
（2）在检验"比较两个嵌套 Poisson 模型（$\\phi = 1$）"与"比较两个嵌套正态回归模型（$\\sigma^2$ 未知）"时，为什么前者用 $\\Delta D$ 查卡方分布，而后者要构造 $F$ 统计量而非直接用 $\\Delta SSE$？</p>`,
      hint: `正态分布中 $\\phi = \\sigma^2$ 通常是未知的，必须从全模型 $MSE_F$ 估计！而 $\\Delta D^*$ 需要除以 $\\sigma^2$。`,
      answer: `<p><strong>概念关系：</strong>饱和模型为每个观测分配一个独立参数（$\\hat{\\mu}_i = y_i$），是对数似然 $\\ell_{\\text{sat}}$ 的理论上界；$D^* = 2(\\ell_{\\text{sat}} - \\ell_{\\text{model}})$ 衡量当前模型距离饱和模型的似然损失；而 $D = \\phi D^*$。</p>
<p><strong>（1）正态回归退化：</strong>在正态分布下 $\\ell_{\\text{sat}} - \\ell_{\\text{model}} = \\frac{SSE}{2\\sigma^2}$，故 $D^* = \\frac{SSE}{\\sigma^2}$；再乘以 $\\phi = \\sigma^2$ 即得 $D = \\sigma^2 D^* = SSE$。</p>
<p><strong>（2）嵌套检验差异：</strong>对于 Poisson（$\\phi=1$ 已知），$\\Delta D = \\Delta D^* = 2(\\ell_{\\text{full}} - \\ell_{\\text{reduced}}) \\approx \\chi^2_q$；但在正态回归中 $\\phi = \\sigma^2$ 未知，必须用全模型均方误差 $\\hat{\\phi} = SSE_F/(n-k-1)$ 替代，相除并除以 $q$ 后正巧得到 $\\frac{(SSE_R - SSE_F)/q}{SSE_F/(n-k-1)} \\sim F_{q, n-k-1}$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>请从伯努利分布的均值 $\\mu_i = \\hat{y}_i$ 与饱和模型（$\\mu_{i,\\text{sat}} = y_i$）的对数似然出发，推导伯努利偏差公式：</p>
<div class="math-display">$$D = 2\\sum_{i=1}^n \\left(y_i\\ln\\frac{y_i}{\\hat{y}_i} + (1-y_i)\\ln\\frac{1-y_i}{1-\\hat{y}_i}\\right)$$</div>
<p>并解释当每个观测都是未分组二元响应 $y_i \\in \\{0, 1\\}$ 时，为什么上式直接化简为 $-2\\ell_{\\text{model}} = -2\\left(\\sum_{y_i=1}\\ln\\hat{y}_i + \\sum_{y_i=0}\\ln(1-\\hat{y}_i)\\right)$？（附：如果用 4 条样本 $\\hat{y} = (0.8, 0.9, 0.2, 0.3)$ 对应 $y = (1, 1, 0, 1)$，请算出该 Logistic 模型的 Deviance）。</p>`,
      hint: `利用极限 $\\lim_{x \\to 0^+} x\\ln x = 0$ 计算饱和模型对数似然 $\\ell_{\\text{sat}}$；然后代入 4 个样本计算。`,
      answer: `<p><strong>推导与化简：</strong>伯努利对数似然为 $\\ell(\\mu) = \\sum_{i=1}^n [y_i\\ln\\mu_i + (1-y_i)\\ln(1-\\mu_i)]$。</p>
<ul>
  <li>在一般情况 $\\mu_{i,\\text{sat}} = y_i$ 代入 $2(\\ell_{\\text{sat}} - \\ell_{\\text{model}})$ 即得偏差通用式。</li>
  <li>当 $y_i \\in \\{0, 1\\}$ 时，由 $\\lim_{x\\to 0^+} x\\ln x = 0$ 可知，$y_i = 1$ 处 $1\\ln 1 + 0\\ln 0 = 0$，$y_i = 0$ 处同理为 $0$，于是饱和模型对数似然 $\\ell_{\\text{sat}} = \\mathbf{0}$！因此 $D = 2(0 - \\ell_{\\text{model}}) = -2\\ell_{\\text{model}}$。</li>
</ul>
<p><strong>数值计算：</strong></p>
<div class="math-display">$$D = -2\\big(\\ln 0.8 + \\ln 0.9 + \\ln(1 - 0.2) + \\ln 0.3\\big) = -2\\big(-0.2231 - 0.1054 - 0.2231 - 1.2040\\big) = 2 \\times 1.7556 \\approx \\mathbf{3.511}$$</div>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>为什么勘误表中特意修正了第 14.4 节："增加 $q$ 个参数需使<strong>两倍对数似然 $2\\ell$</strong> 至少增加 $2q$（AIC）或 $q\\ln n$（BIC），即<strong>对数似然 $\\ell$ 本身</strong>只需增加 $q$（AIC）或 $\\frac{1}{2}q\\ln n$（BIC）"？此外，在模型选择中，<strong>AIC/BIC</strong> 与 <strong>似然比检验（LRT）</strong> 在适用范围上有何根本区别？</p>`,
      hint: `记住 $AIC = -2\\ell + 2p$ 与 $BIC = -2\\ell + p\\ln n$ 前面都有因子 $-2$；另外 LRT 只能用于什么模型？`,
      answer: `<p><strong>1. 因子 2 的坑：</strong>因为 $AIC = -2\\ell + 2p$，加入 $q$ 个参数后要使 $AIC_{\\text{new}} \\lt AIC_{\\text{old}}$，必须满足 $2(\\ell_{\\text{new}} - \\ell_{\\text{old}}) \\gt 2q$，两边消掉 2 即要求对数似然 $\\ell$ 至少增加 $q$（同理 BIC 要求 $\\Delta\\ell \\gt \\frac{1}{2}q\\ln n$）。把 $2q$ 错记成 $\\Delta\\ell$ 的门槛会把选模标准严苛一倍！</p>
<p><strong>2. 适用范围对比：</strong><strong>LRT 仅适用于嵌套模型</strong>（且同分布族），而 <strong>AIC/BIC 可同时比较非嵌套模型</strong>（例如比较具有不同特征子集的模型，甚至比较同一数据下的不同分布族如 Gamma vs Inverse Gaussian，只要两者包含完整对数似然常数项）。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在离散 GLM（如 Logistic 回归，其饱和对数似然 $\\ell_{\\max} = 0$）中，第 14.5 节先给出了 Cox-Snell 式 $R^2 = 1 - \\exp\\left(\\frac{2(\\ell_0 - \\ell(\\boldsymbol{b}))}{n}\\right)$，随后又定义 $\\text{max-scaled } R^2 = \\frac{R^2}{1 - \\exp(2\\ell_0/n)}$。<br>
（1）请解释为什么未缩放的 $R^2$ 上限严格小于 1，并证明当当前模型达到完美拟合（$\\ell(\\boldsymbol{b}) = \\ell_{\\max} = 0$）时，max-scaled $R^2$ 恰好等于 $1$；<br>
（2）若某逻辑回归在 $n = 50$ 个样本上仅含截距的模型 $\\ell_0 = -34.66$，完整模型 $\\ell(\\boldsymbol{b}) = -15.00$，请分别计算 Cox-Snell $R^2$、max-scaled $R^2$ 与 McFadden pseudo-$R^2$（取 $\\ell_{\\max} = 0$）。</p>`,
      hint: `当 $\\ell(\\boldsymbol{b}) = 0$ 时，未缩放 $R^2$ 等于 $1 - \\exp(2\\ell_0 / n) \\lt 1$！`,
      answer: `<p><strong>（1）缩放原理：</strong>由于仅含截距模型的对数似然 $\\ell_0 \\lt 0$，即使当前模型在离散响应上做到极致（$\\ell(\\boldsymbol{b}) = \\ell_{\\max} = 0$），未缩放 $R^2$ 的最大可能值也只能达到 $1 - \\exp(2\\ell_0 / n) \\lt 1$。除以这个理论上限后，max-scaled $R^2$ 的值域被重新拉伸回 $[0, 1]$，在完美模型时恰好等于 $1$。</p>
<p><strong>（2）数值计算：</strong></p>
<ul>
  <li>$2(\\ell_0 - \\ell(\\boldsymbol{b}))/n = 2(-34.66 + 15.00)/50 = -0.7864$，$e^{-0.7864} \\approx 0.4555$，故 Cox-Snell $R^2 = 1 - 0.4555 = \\mathbf{0.5445}$。</li>
  <li>理论上限 $1 - \\exp(2(-34.66)/50) = 1 - e^{-1.3864} = 1 - 0.2500 = 0.7500$，故 $\\text{max-scaled } R^2 = \\frac{0.5445}{0.7500} = \\mathbf{0.7260}$。</li>
  <li>$\\text{pseudo-}R^2 = \\frac{-15.00 - (-34.66)}{0 - (-34.66)} = \\frac{19.66}{34.66} \\approx \\mathbf{0.5672}$。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>第 14.5 节指出：在正态线性回归（且固定尺度参数 $\\sigma^2$ 时），$\\text{pseudo-}R^2 = \\frac{\\ell(\\boldsymbol{b}) - \\ell_0}{\\ell_{\\max} - \\ell_0}$ 会精确退化为普通线性回归的决定系数 $R^2$。请利用第 14.2 节的高斯对数似然公式严格证明这一结论！</p>`,
      hint: `对高斯分布（已知固定 $\\sigma^2$）：$\\ell(\\boldsymbol{b}) = C - \\frac{SSE}{2\\sigma^2}$，$\\ell_0 = C - \\frac{SST}{2\\sigma^2}$，而饱和模型 $SSE_{\\text{sat}} = 0$ 故 $\\ell_{\\max} = C$！`,
      answer: `<p><strong>证明：</strong>固定 $\\sigma^2$ 时，令常数 $C = -\\frac{n}{2}\\ln(2\\pi\\sigma^2)$。由表 14.2 高斯对数似然公式：</p>
<ul>
  <li>饱和模型（$\\hat{\\mu}_i = y_i$）：$\\ell_{\\max} = C - 0 = C$；</li>
  <li>仅含截距模型（$\\hat{\\mu}_i = \\bar{y}$）：$\\ell_0 = C - \\frac{1}{2\\sigma^2}\\sum (y_i - \\bar{y})^2 = C - \\frac{SST}{2\\sigma^2}$；</li>
  <li>当前回归模型：$\\ell(\\boldsymbol{b}) = C - \\frac{1}{2\\sigma^2}\\sum (y_i - \\hat{y}_i)^2 = C - \\frac{SSE}{2\\sigma^2}$。</li>
</ul>
<p>代入 $\\text{pseudo-}R^2$ 公式，常数 $C$ 与 $2\\sigma^2$ 全部消去：</p>
<div class="math-display">$$\\text{pseudo-}R^2 = \\frac{(C - \\frac{SSE}{2\\sigma^2}) - (C - \\frac{SST}{2\\sigma^2})}{C - (C - \\frac{SST}{2\\sigma^2})} = \\frac{SST - SSE}{SST} = 1 - \\frac{SSE}{SST} = R^2$$</div>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>在泊松回归中，观测到两个样本点：点 A（$y_A = 0,\\ \\hat{y}_A = 2.0$）；点 B（$y_B = 5,\\ \\hat{y}_B = 1.0$）。<br>
（1）分别计算两点各自的<strong>皮尔逊残差 $q_i$</strong> 和 <strong>偏差残差 $d_i$</strong>（注意符号，且泊松 $y=0$ 处 $0\\ln(0/\\hat{y}) = 0$）；<br>
（2）解释为什么在右偏计数数据或 GLM 中，直接画原始残差 $y_i - \\hat{y}_i$ 做诊断图会产生误导，而偏差残差通常比皮尔逊残差更接近正态对称？</p>`,
      hint: `对点 A，公式为 $d_A = -\\sqrt{2(0 - (0 - 2.0))} = -\\sqrt{4} = -2.0$；对点 B，算出 $5\\ln 5 - 4$。`,
      answer: `<p><strong>（1）残差计算：</strong></p>
<ul>
  <li><strong>点 A（$y_A = 0, \\hat{y}_A = 2.0$）：</strong>
    <ul>
      <li>Pearson 残差：$q_A = \\frac{0 - 2.0}{\\sqrt{2.0}} = -\\sqrt{2} \\approx \\mathbf{-1.414}$。</li>
      <li>Deviance 残差：$d_A = \\operatorname{sign}(0 - 2.0)\\sqrt{2\\big(0 - (0 - 2.0)\\big)} = -\\sqrt{4} = \\mathbf{-2.000}$。</li>
    </ul>
  </li>
  <li><strong>点 B（$y_B = 5, \\hat{y}_B = 1.0$）：</strong>
    <ul>
      <li>Pearson 残差：$q_B = \\frac{5 - 1.0}{\\sqrt{1.0}} = \\mathbf{+4.000}$。</li>
      <li>Deviance 残差：$d_B = +\\sqrt{2\\big(5\\ln 5 - (5 - 1)\\big)} = \\sqrt{2(8.0472 - 4)} = \\sqrt{8.0944} \\approx \\mathbf{+2.845}$。</li>
    </ul>
  </li>
</ul>
<p><strong>（2）诊断原因：</strong>原始残差未按方差函数 $\\sqrt{\\mathrm{Var}(y_i)}$ 缩放（例如泊松均值大处方差天然大，原始残差必呈喇叭形异方差）。而右偏分布下 Pearson 残差在右侧极端大值处（如点 B 的 $+4.0$）仍严重右偏；偏差残差是对数似然贡献的平方根变换，更能拉平右偏长尾，使其分布更接近标准正态。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>对于一个包含 $n$ 个观测、$k$ 个自变量的良好拟合的分组泊松回归模型（假设 $\\phi = 1$ 且每组期望计数不太小），当把所有观测的皮尔逊残差平方求和 $\\sum q_i^2$ 或偏差残差平方求和 $\\sum d_i^2$ 时，其数值理论上大约应接近什么量级？如果发现算出来的总和是自由度 $n - k - 1$ 的 5 倍，可能提示哪三类问题？</p>`,
      hint: `在大样本分组计数条件下，$Q$ 与 $D$ 近似服从 $\\chi^2_{n-k-1}$，而 $\\chi^2_\\nu$ 分布的期望值就是 $\\nu$！`,
      answer: `<p>理论上，若模型设定正确且无过度离散，$Q = \\sum q_i^2$ 与 $D = \\sum d_i^2$ 均近似服从自由度为 $n - k - 1$ 的卡方分布，因此它们的期望值都约等于 <strong>$n - k - 1$</strong>（即平均每观测 $\\approx 1$）。</p>
<p>若观测值高达自由度的 5 倍，提示可能存在：（1）<strong>过度离散</strong>（未观测异质性/相关性）；（2）<strong>遗漏重要预测变量或未捕捉的非线性/交互项</strong>；（3）<strong>极端离群点</strong>，或在未分组的稀疏小计数数据下卡方渐近失效。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>为什么在对<strong>未分组的二元 0-1 数据（Bernoulli）</strong>做拟合优度检验时，不能直接把算出的 Deviance $D$ 与 $\\chi^2_{n-k-1}$ 临界值比较来判断模型拟合好坏？（提示：思考在二元 0-1 数据中，即使模型概率 $\\hat{\\pi}_i$ <strong>完全正确</strong>，单个点对 Deviance 的贡献只取决于 $\\hat{\\pi}_i$ 自己）。</p>`,
      hint: `对单个 0-1 观测，条件期望 Deviance 是 $-2[\\pi_i \\ln \\pi_i + (1-\\pi_i)\\ln(1-\\pi_i)]$，它只依赖于 $\\pi_i$ 而几乎不反映模型是否失拟！`,
      answer: `<p>在未分组的二元 0-1 数据中，当模型完全正确（$\\hat{\\pi}_i = \\pi_i$）时，Deviance 等于 $-2\\sum [y_i\\ln\\hat{\\pi}_i + (1-y_i)\\ln(1-\\hat{\\pi}_i)]$。对已知 $\\pi_i$ 的伯努利分布而言，它并非独立地逼近 $\\chi^2_{n-k-1}$——事实上，如果真实的 $\\pi_i$ 全部等于 $0.5$，无论模型多完美，每个观测的偏差期望都是 $2\\ln 2 \\approx 1.386$（总偏差约为 $1.386n$，与 $n-k-1$ 并不对等！），而如果 $\\pi_i$ 接近 0.01 则均值远小于 1。</p>
<p>因此<strong>单靠未分组二元数据的 Deviance 绝对值无法检验总体拟合优度</strong>（需要改用分组检验如 Hosmer-Lemeshow，或用嵌套偏差差 $\\Delta D$ 比较两个嵌套模型）。</p>`
    }
  ],

  16: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在构建回归树时，理想目标是找一种空间划分 $R_1, \\dots, R_J$ 使总 RSS 最小，但算法实际上采用的是<strong>自顶向下的贪心递归二叉分裂（Recursive Binary Splitting）</strong>，再配合<strong>代价复杂度剪枝（Cost-complexity pruning）</strong>。<br>
（1）为什么不能直接做全局最优划分，也不能单纯靠"只有当 RSS 下降超过某阈值才分裂"的早停策略？<br>
（2）在剪枝目标 $\\sum_{m=1}^{|T|}\\sum_{i\\in R_m}(y_i - \\hat{y}_{R_m})^2 + \\alpha |T|$ 中，惩罚系数 $\\alpha$ 从 $0$ 增大到 $+\\infty$ 时，树的大小 $|T|$、偏差与方差如何变化？</p>`,
      hint: `（1）局部看似收益小的第 1 步分裂，可能为第 2 步打开巨大的收益空间！（2）$\\alpha = 0$ 是未剪枝最大树，$\\alpha \\to \\infty$ 退化为单根节点。`,
      answer: `<p><strong>（1）策略原因：</strong></p>
<ul>
  <li>在多维空间中穷举所有可能的矩形切分是 NP-hard（组合爆炸）的，因此只能用贪心递归二叉分裂；</li>
  <li>若采用短视的"早停阈值"，可能出现当前这一刀看似 RSS 下降极小，但切完后下一刀能带来巨大下降的情形（例如异或 XOR 结构）。因此更佳策略是<strong>先长成一棵很深的大树，再用代价复杂度剪枝回剪</strong>。</li>
</ul>
<p><strong>（2）$\\alpha$ 的作用：</strong>$\\alpha = 0$ 时完全不惩罚叶子数 $|T|$，保留极深的未剪枝树（低偏差、极高方差）；随着 $\\alpha$ 增大，叶子数 $|T|$ 单调减少（树变浅），模型方差下降而偏差增大；最终通过 <strong>交叉验证（CV）</strong> 选出测试误差最低的 $\\alpha$。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>某分类树节点共有 $400$ 个观测，属于正类（Class 1）的有 $100$ 个、负类（Class 0）的有 $300$ 个。现考虑两种候选分裂方案：<br>
方案 A：左子节点（$200$ 负，$0$ 正），右子节点（$100$ 负，$100$ 正）；<br>
方案 B：左子节点（$180$ 负，$20$ 正），右子节点（$120$ 负，$80$ 正）。<br>
（1）计算分裂前与两种方案分裂后的整体<strong>分类误差率（Classification error rate）</strong>；<br>
（2）计算两种方案分裂后的加权<strong>基尼系数（Gini index $= \\sum \\hat{p}_{mk}(1-\\hat{p}_{mk})$）</strong>，并据此解释为什么在树生长过程中更优先使用基尼系数或交叉熵，而不是分类误差率？</p>`,
      hint: `分别计算两个子节点的错分样本数之和除以 400！你会惊奇地发现方案 A 和 B 的分类误差率一模一样，但方案 A 产生了绝对纯净的左节点！`,
      answer: `<p><strong>（1）分类误差率计算：</strong></p>
<ul>
  <li>分裂前：多数类为负类（300），错分 100 个正类，整体误差率 $= 100 / 400 = \\mathbf{0.25}$。</li>
  <li>方案 A：左节点错分 $0$，右节点错分 $100$，加权误差率 $= (0 + 100)/400 = \\mathbf{0.25}$。</li>
  <li>方案 B：左节点错分 $20$，右节点错分 $80$，加权误差率 $= (20 + 80)/400 = \\mathbf{0.25}$。</li>
</ul>
<p>可见仅看分类误差率，方案 A、B 甚至连"不分裂"都完全打平（均为 $0.25$）！</p>
<p><strong>（2）加权基尼系数比较（两类时 $G = 2\\hat{p}(1-\\hat{p})$）：</strong></p>
<ul>
  <li>方案 A：$G_L = 2(1)(0) = 0$，$G_R = 2(0.5)(0.5) = 0.50$，加权 $G_A = 0.5 \\times 0 + 0.5 \\times 0.50 = \\mathbf{0.25}$。</li>
  <li>方案 B：$G_L = 2(0.9)(0.1) = 0.18$，$G_R = 2(0.6)(0.4) = 0.48$，加权 $G_B = 0.5 \\times 0.18 + 0.5 \\times 0.48 = \\mathbf{0.33}$。</li>
</ul>
<p><strong>结论：</strong>基尼系数与交叉熵严格凹函数性质使其对<strong>节点纯度提升高度敏感</strong>，能够果断挑出产生纯左节点的方案 A，而分类误差率对同一侧（均以负类为多数）的比例变化完全麻木，故仅适合用作剪枝评估而非节点分裂准则。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>现有 6 个一维观测数据：$(x_i, y_i)$ 分别为 $(1, 2),\\ (2, 3),\\ (4, 5),\\ (6, 12),\\ (7, 13),\\ (9, 11)$。请用一棵只有 1 次切分（深度为 1、含 2 个叶子节点）的回归树去拟合这些数据：<br>
（1）如果尝试切分点 $x \\lt 5$（左边 3 个点，右边 3 个点）对比切分点 $x \\lt 3$（左边 2 个点，右边 4 个点），哪一个切分使总 RSS 更低？请算出各自的左右均值预测与总 RSS；<br>
（2）假如对自变量 $x$ 取严格单调变换 $x^* = \\ln(x)$，最优切分位置（在样本之间的排序关系）和对应的最优预测值 $\\hat{y}_{R_m}$ 以及最小 RSS 会改变吗？</p>`,
      hint: `对每组数据算出组内均值 $\\bar{y}_R$ 和离差平方和 $\\sum (y_i - \\bar{y}_R)^2$；单调变换不改变 $x_i$ 的顺序！`,
      answer: `<p><strong>（1）切分点比较：</strong></p>
<ul>
  <li><strong>切分 $x \\lt 5$：</strong>
    <ul>
      <li>左区域 $\\{2, 3, 5\\}$：均值 $\\bar{y}_L = 10/3 \\approx 3.333$，$RSS_L = (2-3.333)^2 + (3-3.333)^2 + (5-3.333)^2 = 4.667$；</li>
      <li>右区域 $\\{12, 13, 11\\}$：均值 $\\bar{y}_R = 12$，$RSS_R = 0 + 1 + 1 = 2.000$；</li>
      <li>总 $RSS = 4.667 + 2.000 = \\mathbf{6.667}$。</li>
    </ul>
  </li>
  <li><strong>切分 $x \\lt 3$：</strong>
    <ul>
      <li>左区域 $\\{2, 3\\}$：均值 $2.5$，$RSS_L = 0.25 + 0.25 = 0.50$；</li>
      <li>右区域 $\\{5, 12, 13, 11\\}$：均值 $10.25$，$RSS_R = (-5.25)^2 + 1.75^2 + 2.75^2 + 0.75^2 = 38.75$；</li>
      <li>总 $RSS = 0.50 + 38.75 = \\mathbf{39.25}$。</li>
    </ul>
  </li>
</ul>
<p>显然 $x \\lt 5$ 远优于 $x \\lt 3$（实际上可验证全部 5 个候选切点中 $x \\lt 5$ 就是全局最优）。</p>
<p><strong>（2）单调变换不变性：</strong>取 $x^* = \\ln(x)$ 严格保序，所有观测点的左右顺序完全不变，最优切分仅变成 $\\ln x \\lt \\ln 5$，划分出的样本集合、叶子均值预测及最小 RSS（$6.667$）<strong>完全不变</strong>！这也是第 16.1 节"树模型无需对预测变量做标准化或对数变换"的数学根源。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么决策树相比线性回归拥有"<strong>无需构造哑变量即可直接处理类别变量</strong>"与"<strong>对数值特征缩放不敏感</strong>"的优势，但同时单棵决策树却极少单独用于追求最高预测精度的任务中（往往在样本外表现不如线性回归或集成树）？</p>`,
      hint: `思考决策树的方差来源（阶梯状分段常数、边界硬划分导致的极端不稳定性）以及它如何拟合一条简单的斜线 $y = x_1 + x_2$。`,
      answer: `<p><strong>单棵决策树的三大局限：</strong></p>
<ol>
  <li><strong>高方差（极度不稳定）：</strong>由于树采用分层贪心切分，顶层切分哪怕因训练集微调了一两个样本而改变，整棵子树结构就会产生连锁式剧变，预测方差很大。</li>
  <li><strong>难以捕捉加性平滑线性关系：</strong>决策树边界只能平行于坐标轴，如果真实关系是简单的斜平面 $Y = X_1 + X_2$，树需要用大量繁琐的"锯齿状阶梯"去逼近。</li>
  <li><strong>外推能力为零：</strong>在训练范围之外预测永远停留在最边缘叶子节点的常数均值上。</li>
</ol>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>在 Bagging 和随机森林中，需要对大小为 $n$ 的原始数据集进行有放回的 Bootstrap 抽样（每次抽 $n$ 个样本构成一棵树的训练集）。<br>
（1）计算某条特定观测 $i$ <strong>不被选中进入某一棵树训练集（即成为袋外观测 OOB, Out-of-Bag）</strong>的概率，并求当 $n \\to \\infty$ 时的极限；<br>
（2）如果 Bagging 对回归树不断增加树的数量 $B$（例如从 $B = 100$ 增加到 $B = 10{,}000$），为什么不会导致过拟合？</p>`,
      hint: `（1）每次抽样不抽到第 $i$ 条的概率是 $1 - \\frac{1}{n}$，独立抽 $n$ 次；（2）Bagging 对 $B$ 个<strong>同分布随机变量</strong>取平均，方差怎么随 $B$ 变化？`,
      answer: `<p><strong>（1）OOB 概率推导：</strong>单次有放回抽取未抽中观测 $i$ 的概率为 $1 - \\frac{1}{n}$；独立重复 $n$ 次仍未抽中的概率为：</p>
<div class="math-display">$$P(\\text{OOB}) = \\left(1 - \\frac{1}{n}\\right)^n \\xrightarrow{n \\to \\infty} e^{-1} \\approx \\mathbf{36.8\\%}$$</div>
<p>（即平均每棵树有约 $63.2\\%$ 的独特样本参与训练，剩下约 $36.8\\%$ 的样本可用于无须额外切分验证集的 OOB 误差估计）。</p>
<p><strong>（2）增加 $B$ 不会过拟合的原因：</strong>在 Bagging 中，每棵树是对同分布的 bootstrap 样本独立生长的，设每棵树在 $x_0$ 处的预测 $\\hat{f}^{*b}(x_0)$ 均值为 $\\mu$、方差为 $\\sigma^2$、两两相关系数为 $\\rho$，则均值预测的期望不变，而方差为 $\\rho \\sigma^2 + \\frac{1 - \\rho}{B}\\sigma^2$。增大 $B$ 只是用大数定律进一步磨平 Monte Carlo 抽样噪声（使 $\\frac{1-\\rho}{B}\\sigma^2 \\to 0$），<strong>既不增加模型自由度也不降低偏差，因此不会过拟合</strong>。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>上一题给出了同方差相关随机变量平均值的方差公式：若 $B$ 棵树的预测方差均为 $\\sigma^2$，任意两棵不同树之间的相关系数为 $\\rho \\ge 0$，则集成平均预测的方差为：</p>
<div class="math-display">$$\\mathrm{Var}\\left(\\frac{1}{B}\\sum_{b=1}^B \\hat{f}^{*b}(x_0)\\right) = \\rho\\sigma^2 + \\frac{1 - \\rho}{B}\\sigma^2$$</div>
<p>（1）假如数据中有一个极其强势的主导特征 $X_1$ 和 19 个中等有效特征。为什么普通 <strong>Bagging（$k = p = 20$）</strong> 下即使 $B = 5{,}000$，方差依然降不下来？<br>
（2）<strong>随机森林（$k \\approx p/3$ 或 $\\sqrt{p}$）</strong> 是如何突破这个瓶颈的？如果把 $k$ 调得太小（比如 $k = 1$），虽然 $\\rho$ 降得很低，又会带来什么负面代价？</p>`,
      hint: `（1）$B \\to \\infty$ 时方差被锁死在 $\\rho\\sigma^2$！（2）思考单棵树的偏差（单个树变弱了）与相关性 $\\rho$ 之间的权衡。`,
      answer: `<p><strong>（1）Bagging 瓶颈：</strong>当存在极强主导特征 $X_1$ 时，几乎每棵 bootstrap 树在根节点都会第一时间选中 $X_1$ 进行切分，导致长出的所有 $B$ 棵树长得非常像，树间相关性 $\\rho$ 很高。即使 $B \\to \\infty$ 消除了第二项，方差依然被卡在较大的下界 $\\rho\\sigma^2$ 处降不下来。</p>
<p><strong>（2）随机森林的突破与 $k$ 的权衡：</strong>随机森林每次分裂只允许从随机抽取的 $k \\lt p$ 个特征子集中挑选，从而大约有 $(p-k)/p$ 的分裂机会把强特征 $X_1$ 排除在外，强制让其他次强特征担任顶层分裂，显著<strong>去相关性（降低 $\\rho$）</strong>，打破了 $\\rho\\sigma^2$ 的方差下界。</p>
<p><strong>$k=1$ 的代价：</strong>若 $k$ 过小（如 $k=1$），每次分裂纯属随机抓一个特征，许多无关噪声特征也会被迫用来切分，导致每棵单树预测能力严重下降、<strong>偏差显著增大</strong>（欠拟合）。因此 $k$ 本质上控制了"单树偏差"与"树间去相关降方差"的权衡。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>对比 <strong>Bagging / Random Forest</strong> 与 <strong>Boosting</strong> 的三大核心差异：<br>
（1）为什么 Bagging/RF 主要通过<strong>降低方差</strong>来提升精度（通常搭配未剪枝的深树），而 Boosting 主要通过<strong>降低偏差</strong>来提升精度（通常搭配很浅的树桩/小树）？<br>
（2）为什么 Bagging 增大 $B$ 不会过拟合，而 Boosting 持续增大迭代次数 $B$ 却<strong>容易过拟合</strong>？</p>`,
      hint: `Bagging 是"并行民主平均"（偏差等于单棵树的偏差，必须让单棵树自身低偏差）；Boosting 是"串行接力纠错"（不断把前一棵树的残差拿来拟合）。`,
      answer: `<p><strong>（1）降方差 vs 降偏差机制：</strong></p>
<ul>
  <li><strong>Bagging/RF（降方差）：</strong>对同分布树取平均<strong>不会改变期望（偏差）</strong>——因此每棵单树必须足够深（低偏差、高方差），然后靠平均把高方差压下去。</li>
  <li><strong>Boosting（降偏差）：</strong>不用重抽样，而是按顺序每次用一棵浅树（低方差、高偏差）去拟合当前模型留下的残差（或错分样本），把前序模型未捕捉到的系统性模式一步步加进来，从而<strong>逐步压低偏差</strong>。</li>
</ul>
<p><strong>（2）Boosting 过拟合的原因：</strong>随着 Boosting 步数 $B$ 不断增大，模型实际上相当于不断向一个大加法模型里叠加新的树（增加参数与复杂度），越到后面残差里剩下的越主要是不可约随机噪声，强行去拟合这些噪声就会导致训练误差归零而测试误差反弹（过拟合）。因此 Boosting 必须通过交叉验证控制 $B$（以及学习率 $\\lambda$）。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在勘误表中明确指出：递归二叉分裂（recursive binary splitting）<strong>并不是</strong>"每个叶子节点只包含 2 个观测点"。请准确解释 "binary" 一词在该算法中的真正含义，并说明一棵有 $J$ 个终端节点（叶子）的二叉树总共经历了多少次内部节点分裂？</p>`,
      hint: `每一次分裂将一个节点拆成 2 个子节点，使总叶子数增加 $2 - 1 = 1$ 个。`,
      answer: `<p><strong>"Binary" 的真正含义：</strong>指的是每次节点分裂都是<strong>二分叉分裂（binary split）</strong>——即按单个特征的阈值条件（如 $X_j \\lt t$ 与 $X_j \\ge t$，或类别子集归属）把当前节点一分为二，生成两个子节点（而非多叉树）；而每个终端叶子节点最终可以包含任意数量（至少 1 个，通常受最小叶节点样本数限制）的观测点。</p>
<p><strong>分裂次数：</strong>初始根节点有 1 个区域，每次二分分裂会使终端区域总数恰好增加 $1$，因此生成 $J$ 个终端叶子节点的二叉树必定经历了恰好 <strong>$J - 1$ 次</strong>内部节点分裂。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>在某特征数为 $p = 36$ 的数据集上，分别使用随机森林处理（1）分类问题和（2）回归问题。按照第 16.2.2 节的经验推荐值，每次节点分裂时各自随机抽取多少个候选预测变量 $k$？如果在代码中不小心把回归问题的参数写成了 $k = 36$，此时算法实际上退化成了什么模型？</p>`,
      hint: `分类推荐 $k \\approx \\sqrt{p}$，回归推荐 $k \\approx p/3$；$k = p$ 时随机森林等价于什么？`,
      answer: `<p><strong>经验候选特征数：</strong></p>
<ul>
  <li><strong>分类问题：</strong>$k \\approx \\sqrt{36} = \\mathbf{6}$ 个候选特征；</li>
  <li><strong>回归问题：</strong>$k \\approx 36 / 3 = \\mathbf{12}$ 个候选特征。</li>
</ul>
<p>如果在代码中误设为 $k = p = 36$，每次分裂都会考察全部特征，失去了特征随机子集去相关的作用，此时随机森林<strong>完全退化为标准的 Bagging</strong>。</p>`
    },
    {
      type: '场景判断',
      difficulty: '进阶',
      question: `<p>面对以下三个实际保险分析场景，请分别在 <strong>剪枝单决策树</strong>、<strong>随机森林（RF）</strong> 与 <strong>梯度提升树（Boosting）</strong> 中选出最匹配的一种，并简述理由：<br>
（1）理赔核赔部门需要一套直观易懂的流程图规则，向一线核赔员解释为什么某案件触发人工复核；<br>
（2）数据维度中等（$p = 30$），部分变量间相关性强，要求预测稳健且团队几乎没有精力精细调迭代次数防止过拟合；<br>
（3）拥有十万条高质量理赔记录且希望通过精细交叉验证调参冲击最低的样本外预测误差。</p>`,
      hint: `对照可解释性、防过拟合鲁棒性、以及逐阶残差逼近的极限精度。`,
      answer: `<p><strong>（1）剪枝单决策树：</strong>唯一能直接绘制成清晰可读业务流程图、向一线业务人员透明解释分裂规则的模型。</p>
<p><strong>（2）随机森林（RF）：</strong>随机特征子集天然打散强相关变量，且增大 $B$ 几乎不会过拟合，对超参数非常稳健、调参省心，不易翻车。</p>
<p><strong>（3）Boosting（提升树）：</strong>通过顺序拟合残差能精细逼近复杂非线性与交互边界，在充分样本与良好 CV 调参（迭代次数 $B$、学习率、树深）下，往往比 Bagging/RF 达到更高的预测精度上限。</p>`
    }
  ],

  17: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>主成分分析（PCA）通过最大化线性组合 $Z_m = \\sum_{j=1}^p \\phi_{jm} X_j$ 的样本方差来求载荷向量 $\\boldsymbol{\\phi}_m$，但必须同时附加两条约束：</p>
<div class="math-display">$$(1)\\ \\sum_{j=1}^p \\phi_{jm}^2 = 1;\\qquad (2)\\ \\sum_{j=1}^p \\phi_{jk}\\phi_{jm} = 0\\ (k \\lt m)$$</div>
<p>请分别说明如果<strong>去掉约束（1）</strong>和<strong>去掉约束（2）</strong>，优化问题会发生什么退化？</p>`,
      hint: `（1）若不限制长度，把 $\\boldsymbol{\\phi}_1$ 放大 100 倍，方差放大多少倍？（2）若不要求与 $Z_1$ 正交，第二主成分 $Z_2$ 会找去哪里？`,
      answer: `<p><strong>去掉约束（1）（单位长度约束）：</strong>由于 $\\mathrm{Var}(c Z_1) = c^2 \\mathrm{Var}(Z_1)$，只需把载荷向量 $\\boldsymbol{\\phi}_1$ 乘以任意大常数 $c \\to \\infty$，方差就能无限增大，优化问题<strong>无界、没有有限解</strong>。</p>
<p><strong>去掉约束（2）（正交性约束）：</strong>如果不要求 $\\boldsymbol{\\phi}_2$ 与 $\\boldsymbol{\\phi}_1$ 正交，求第二主成分 $Z_2$ 时，最大化方差的结果会直接重新落回第一主成分方向 $\\boldsymbol{\\phi}_1$（给出完全重复的信息，无法提取新的正交变异方向）。正交约束既保证了各载荷向量正交，也同时确保了各主成分得分之间<strong>样本不相关</strong>。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>设经过中心化（均值为 0）的 4 条观测在 2 个变量 $(X_1, X_2)$ 上的数据为：$(-2, -1),\\ (-1, -0.5),\\ (1, 0.5),\\ (2, 1)$。已知第一主成分的载荷向量为 $\\boldsymbol{\\phi}_1 = \\left(\\frac{2}{\\sqrt{5}},\\ \\frac{1}{\\sqrt{5}}\\right)'$。<br>
（1）验证 $\\boldsymbol{\\phi}_1$ 满足单位长度约束，并写出与其正交的第二主成分单位载荷向量 $\\boldsymbol{\\phi}_2$；<br>
（2）计算第 1 条观测 $(-2, -1)$ 与第 4 条观测 $(2, 1)$ 在第一主成分上的得分 $z_{11}, z_{41}$；<br>
（3）计算原始总方差 $\\sum_{j=1}^2 \\mathrm{Var}(X_j)$、第一主成分方差 $\\mathrm{Var}(Z_1)$ 以及方差解释比例 $\\text{PVE}_1$（提示：所有观测恰好严格落在一条直线上！）。</p>`,
      hint: `注意第 17 章公式中使用 $1/n$（而非 $1/(n-1)$）定义样本方差（其实分子分母同乘 $1/n$ 或 $1/(n-1)$ 时 PVE 完全相同）。`,
      answer: `<p><strong>（1）载荷验证与 $\\boldsymbol{\\phi}_2$：</strong>$\\left(\\frac{2}{\\sqrt{5}}\\right)^2 + \\left(\\frac{1}{\\sqrt{5}}\\right)^2 = \\frac{4+1}{5} = 1$。正交单位向量为 $\\boldsymbol{\\phi}_2 = \\left(-\\frac{1}{\\sqrt{5}},\\ \\frac{2}{\\sqrt{5}}\\right)'$（或反号）。</p>
<p><strong>（2）得分计算：</strong></p>
<ul>
  <li>$z_{11} = (-2)\\frac{2}{\\sqrt{5}} + (-1)\\frac{1}{\\sqrt{5}} = -\\frac{5}{\\sqrt{5}} = \\mathbf{-\\sqrt{5}}$；</li>
  <li>$z_{41} = (2)\\frac{2}{\\sqrt{5}} + (1)\\frac{1}{\\sqrt{5}} = \\frac{5}{\\sqrt{5}} = \\mathbf{+\\sqrt{5}}$（同理 $z_{21} = -\\frac{\\sqrt{5}}{2},\\ z_{31} = +\\frac{\\sqrt{5}}{2}$）。</li>
</ul>
<p><strong>（3）方差与 PVE：</strong>按 $\\frac{1}{n}\\sum x_{ij}^2$ 计算：</p>
<ul>
  <li>$\\mathrm{Var}(X_1) = \\frac{4+1+1+4}{4} = 2.5$，$\\mathrm{Var}(X_2) = \\frac{1+0.25+0.25+1}{4} = 0.625$，总方差 $= 3.125$。</li>
  <li>$\\mathrm{Var}(Z_1) = \\frac{5 + 1.25 + 1.25 + 5}{4} = 3.125$。</li>
  <li>$\\text{PVE}_1 = \\frac{3.125}{3.125} = \\mathbf{1.00\\ (100\\%)}$。因为 4 个点共线，仅第 1 主成分就 $100\\%$ 完美保留了全部信息（所有 $z_{i2} = 0$）。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>如果小明用软件 A 算出第一主成分载荷为 $\\boldsymbol{\\phi}_1 = (0.707, 0.707)'$，而小红用软件 B 算出同一数据的第一主成分载荷为 $\\boldsymbol{\\phi}_1 = (-0.707, -0.707)'$，是否意味着其中一个软件算错了？这样符号翻转对主成分得分 $z_{i1}$、近似重构 $\\hat{x}_{ij}$ 以及 $\\text{PVE}_1$ 分别有什么影响？</p>`,
      hint: `方差 $\\mathrm{Var}(-Z_1) = \\mathrm{Var}(Z_1)$，而重构公式是 $z_{im}\\phi_{jm}$ 两项相乘！`,
      answer: `<p><strong>两个软件都没有错！</strong>PCA 主成分定义的是"方差最大的方向直线"，一条直线有两个相反的单位方向向量（$\\boldsymbol{\\phi}_m$ 与 $-\\boldsymbol{\\phi}_m$ 满足完全相同的单位长度与正交约束，且方差相等），因此主成分载荷存在<strong>符号不唯一性（sign flip ambiguity）</strong>。</p>
<ul>
  <li><strong>得分 $z_{i1}$：</strong>全部同步反号（$z_{i1} \\to -z_{i1}$）；</li>
  <li><strong>近似重构 $z_{i1}\\phi_{j1}$：</strong>负负得正，重构值 $(-z_{i1})(-\\phi_{j1}) = z_{i1}\\phi_{j1}$ <strong>完全不变</strong>；</li>
  <li><strong>$\\text{PVE}_1$：</strong>因为 $\\mathrm{Var}(-Z_1) = \\mathrm{Var}(Z_1)$，方差解释比例 <strong>完全不变</strong>。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>为什么在做 PCA 之前通常要求对各变量进行<strong>标准化（Scaling：减去均值并除以各自标准差）</strong>？举一个实例说明：如果不标准化直接对协方差矩阵做 PCA，会发生什么扭曲？又在什么特殊情况下，反而是<strong>不应该标准化</strong>（保持原始量纲直接做 PCA）的？</p>`,
      hint: `（1）比如变量 $X_1$ 是年收入（单位：元，方差约 $10^{10}$），$X_2$ 是年龄（单位：岁，方差约 $10^2$）；（2）如果所有变量已经是同一单位（如 20 只股票的日收益率，或同一问卷的 1–5 分题项），且方差大小本身反映了信息重要度呢？`,
      answer: `<p><strong>1. 必须标准化的原因：</strong>PCA 的目标是最大化线性组合方差。如果 $X_1$ 以"分/元"计（方差 $10^{10}$）而 $X_2$ 以"年"计（方差 $10^2$），只需把全部权重押在 $X_1$ 上（$\\boldsymbol{\\phi}_1 \\approx (1, 0)'$）就能轻松获得 $10^{10}$ 的方差，第一主成分将退化为纯度量尺度最大的那个变量，完全受人为选定的物理单位左右。标准化后所有特征方差都等于 1，使 PCA 在无量纲的相关矩阵上公平提取结构。</p>
<p><strong>2. 不应标准化的场景：</strong>当所有变量<strong>本来就使用完全相同的自然单位和尺度</strong>（例如同一批投资组合中各股票的百分比收益率、同一张灰度图像的所有像素点强度），且某变量方差更大本身就代表它确实携带了更强的真实波动信号时，标准化反而会把低波动噪声变量强行放大到与高信号变量同等地位，此时应只中心化、不除以标准差。</p>`
    },
    {
      type: '图像解读',
      difficulty: '进阶',
      question: `<p>在一张由 PC1（横轴）与 PC2（纵轴）构成的<strong>双标图（Biplot）</strong>中，若观察到以下几何现象，分别该如何解读？<br>
（1）变量 A 与变量 B 的载荷箭头夹角接近 $0^\\circ$，而变量 C 的箭头与 A 几乎成 $180^\\circ$ 反向；<br>
（2）变量 D 的箭头非常短小（几乎缩在原点附近），而观测样本点 #42 远远孤立在右上角远离中心的位置。</p>`,
      hint: `载荷箭头夹角余弦近似反映变量在 PC1-PC2 平面内的相关性；箭头长度反映该变量被前两个主成分解释（投影）的充分程度。`,
      answer: `<p><strong>（1）箭头方向与夹角：</strong>变量 A 与 B 方向一致（夹角接近 $0^\\circ$），说明它们在 PC1–PC2 平面上高度<strong>正相关</strong>（由相同主成分共同驱动）；变量 C 与 A 反向（$180^\\circ$），说明 C 与 A 在前两主成分上呈强<strong>负相关</strong>。</p>
<p><strong>（2）箭头长度与孤立得分点：</strong>变量 D 箭头很短，说明 D 在 PC1 和 PC2 上的载荷均接近 0——该变量几乎与前两个主成分正交，其主要变异保存在更高阶主成分（PC3 及以后）中；而观测 #42 得分远离中心，提示它是多维空间中的潜在<strong>离群观测（outlier）</strong>或极端特征组合样本。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某含 $p = 5$ 个标准化变量的数据集做 PCA，得到 5 个主成分的样本方差（特征值）依次为：$2.60,\\ 1.15,\\ 0.70,\\ 0.35,\\ 0.20$。<br>
（1）请检验这 5 个主成分的方差之和为何恰好等于 $5.00$？<br>
（2）逐一计算 $\\text{PVE}_1$ 至 $\\text{PVE}_5$ 与累计 PVE；<br>
（3）如果业务要求累计方差解释比例至少达到 $85\\%$，至少需要保留多少个主成分 $M$？</p>`,
      hint: `因为 5 个变量已标准化，每个原始变量方差都是 $1$，总方差 $= \\sum_{j=1}^5 \\mathrm{Var}(X_j) = 5$。`,
      answer: `<p><strong>（1）总方差守恒：</strong>5 个变量标准化后各自方差均为 1，故 $\\sum_{j=1}^5 \\mathrm{Var}(X_j) = 5$。正交变换 $\\boldsymbol{\\Phi}$ 保持矩阵迹与总方差不变，因此 $\\sum_{m=1}^5 \\mathrm{Var}(Z_m) = 2.60 + 1.15 + 0.70 + 0.35 + 0.20 = 5.00$。</p>
<p><strong>（2）PVE 与累计 PVE（除以 5.00）：</strong></p>
<ul>
  <li>PC1：$\\text{PVE}_1 = 2.60/5 = \\mathbf{52\\%}$，累计 $52\\%$；</li>
  <li>PC2：$\\text{PVE}_2 = 1.15/5 = \\mathbf{23\\%}$，累计 $75\\%$；</li>
  <li>PC3：$\\text{PVE}_3 = 0.70/5 = \\mathbf{14\\%}$，累计 $\\mathbf{89\\%}$；</li>
  <li>PC4：$\\text{PVE}_4 = 0.35/5 = \\mathbf{7\\%}$，累计 $96\\%$；</li>
  <li>PC5：$\\text{PVE}_5 = 0.20/5 = \\mathbf{4\\%}$，累计 $100\\%$。</li>
</ul>
<p><strong>（3）保留个数：</strong>前 2 个仅累计 $75\\% \\lt 85\\%$，保留到前 <strong>$M = 3$</strong> 个主成分时累计达到 $89\\% \\ge 85\\%$。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>利用正交矩阵性质（$\\boldsymbol{\\Phi}'\\boldsymbol{\\Phi} = \\boldsymbol{\\Phi}\\boldsymbol{\\Phi}' = \\boldsymbol{I}_p$），证明：对于已中心化的 $n \\times p$ 数据矩阵 $\\boldsymbol{X}$：<br>
（1）当保留全部 $M = p$ 个主成分时，重构公式 $\\hat{x}_{ij} = \\sum_{m=1}^p z_{im}\\phi_{jm}$ 精确还原原始数据 $\\boldsymbol{X}$；<br>
（2）利用总平方和分解说明：截断只取前 $M \\lt p$ 个主成分所产生的平均重构误差平方和 $\\frac{1}{n}\\sum_{i=1}^n\\sum_{j=1}^p (x_{ij} - \\hat{x}_{ij}^{(M)})^2$ 恰好等于被丢弃主成分的方差之和 $\\sum_{m=M+1}^p \\mathrm{Var}(Z_m)$。</p>`,
      hint: `矩阵形式中主成分得分矩阵为 $\\boldsymbol{Z} = \\boldsymbol{X}\\boldsymbol{\\Phi}$；用 $\\boldsymbol{\\Phi}'$ 右乘两边即可。`,
      answer: `<p><strong>（1）精确还原证明：</strong>得分矩阵 $\\boldsymbol{Z} = \\boldsymbol{X}\\boldsymbol{\\Phi}$。由于 $\\boldsymbol{\\Phi}$ 是正交方阵，满足 $\\boldsymbol{\\Phi}\\boldsymbol{\\Phi}' = \\boldsymbol{I}_p$，于是：</p>
<div class="math-display">$$\\boldsymbol{Z}\\boldsymbol{\\Phi}' = \\boldsymbol{X}\\boldsymbol{\\Phi}\\boldsymbol{\\Phi}' = \\boldsymbol{X}\\boldsymbol{I}_p = \\boldsymbol{X}$$</div>
<p>展开矩阵乘法元素 $(i, j)$ 即得 $x_{ij} = \\sum_{m=1}^p z_{im}\\phi_{jm}$。</p>
<p><strong>（2）截断重构误差：</strong>只取前 $M$ 个主成分的残差为 $\\boldsymbol{E} = \\sum_{m=M+1}^p \\boldsymbol{z}_m \\boldsymbol{\\phi}_m'$。由于各载荷向量 $\\boldsymbol{\\phi}_m$ 两两正交且为单位向量（$\\boldsymbol{\\phi}_m'\\boldsymbol{\\phi}_{m'} = \\delta_{mm'}$），行向量交叉项全消，得：</p>
<div class="math-display">$$\\frac{1}{n}\\sum_{i=1}^n\\sum_{j=1}^p (x_{ij} - \\hat{x}_{ij}^{(M)})^2 = \\frac{1}{n}\\mathrm{tr}(\\boldsymbol{E}'\\boldsymbol{E}) = \\sum_{m=M+1}^p \\frac{1}{n}\\sum_{i=1}^n z_{im}^2 = \\sum_{m=M+1}^p \\mathrm{Var}(Z_m)$$</div>
<p>这证明 PCA 前 $M$ 个主成分正是在所有 $M$ 维线性近似中<strong>最小化平方重构误差</strong>的最优投影。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>某研究保留了前 $M = 2$ 个主成分用于近似重构 3 个已中心化变量。已知载荷矩阵前两列为 $\\boldsymbol{\\phi}_1 = (0.6,\\ 0.8,\\ 0)'$ 与 $\\boldsymbol{\\phi}_2 = (-0.8,\\ 0.6,\\ 0)'$（注：第 3 个变量前两主成分载荷恰为 0）。现测得某中心化样本在前两个主成分上的得分为 $z_{i1} = 5.0,\\ z_{i2} = -2.0$，而该样本原始真实观测向量为 $\\boldsymbol{x}_i = (4.6,\\ 2.8,\\ 1.5)'$。请：<br>
（1）计算用前 2 个主成分重构出的近似观测 $\\hat{\\boldsymbol{x}}_i$；<br>
（2）计算第 $i$ 个观测在原始变量上的重构残差向量 $\\boldsymbol{x}_i - \\hat{\\boldsymbol{x}}_i$。</p>`,
      hint: `套用 $\\hat{x}_{ij} = z_{i1}\\phi_{j1} + z_{i2}\\phi_{j2}$。`,
      answer: `<p><strong>（1）近似重构：</strong></p>
<ul>
  <li>$\\hat{x}_{i1} = 5.0(0.6) + (-2.0)(-0.8) = 3.0 + 1.6 = \\mathbf{4.6}$；</li>
  <li>$\\hat{x}_{i2} = 5.0(0.8) + (-2.0)(0.6) = 4.0 - 1.2 = \\mathbf{2.8}$；</li>
  <li>$\\hat{x}_{i3} = 5.0(0) + (-2.0)(0) = \\mathbf{0.0}$。</li>
</ul>
<p><strong>（2）重构残差：</strong>$\\boldsymbol{x}_i - \\hat{\\boldsymbol{x}}_i = (4.6 - 4.6,\\ 2.8 - 2.8,\\ 1.5 - 0)' = \\mathbf{(0,\\ 0,\\ 1.5)'}$。由于第 3 个变量（正交于前两个主成分）的信息完全留在 PC3 中，前两个主成分完美重构了前两个变量，而把第 3 个变量留作了重构残差。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在精算数据预处理中，有时人们会问："最多能提取多少个主成分？" 设有 $n$ 个观测样本和 $p$ 个变量，请指出非零主成分的最大可能个数，并举例说明当 $n = 30,\\ p = 100$ 时，为什么最多只能得到 $n - 1 = 29$ 个非零主成分？</p>`,
      hint: `对 $n$ 个点做中心化后，满足 $\\sum_{i=1}^n \\boldsymbol{x}_i = \\boldsymbol{0}$，这 $n$ 个点在 $\\mathbb{R}^p$ 中张成的线性子空间维度至多是多少？`,
      answer: `<p>非零方差主成分的个数上限为 <strong>$\\min(n - 1, p)$</strong>。</p>
<p>当 $n = 30,\\ p = 100$ 时，先对所有样本减去样本均值进行中心化，会施加 1 个线性约束（$30$ 个行向量之和等于 $\\boldsymbol{0}$），因此这 $30$ 个样本点在 100 维空间中至多张成一个 <strong>$29$ 维</strong>的超平面！在其余正交的 $100 - 29 = 71$ 个维度上所有样本投影全为 $0$（方差严格等于 $0$），故最多只有 $n - 1 = 29$ 个非零主成分。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>如果数据集共有 10 个特征，其中前 2 个主成分累计解释了 $92\\%$ 的总方差（$\\text{PVE}_1 + \\text{PVE}_2 = 92\\%$）。现在你的最终目标是用这 10 个特征预测理赔欺诈概率 $Y$。能否直接断言："丢掉后面只占 $8\\%$ 方差的主成分 PC3–PC10 一定不会损失预测 $Y$ 的关键信息"？为什么？</p>`,
      hint: `PCA 只看 $X$ 的内部方差结构，还是无监督的！`,
      answer: `<p><strong>不能断言！</strong>因为 PCA 是纯粹的<strong>无监督降维</strong>方法，PVE 衡量的仅仅是主成分保留了多少<strong>自变量 $X$ 的方差</strong>，完全没有参考响应变量 $Y$。</p>
<p>如果真正区分欺诈行为的精细信号恰好藏在一个本身变动幅度较小、只占 $X$ 总方差 $3\\%$ 的方向上（例如落在 PC4 或 PC5 中），丢弃最后 $8\\%$ 的方差反而可能把对 $Y$ 最有预测力的信息彻底扔掉。判断主成分是否该保留用于监督预测，仍需通过交叉验证或回归检验确认。</p>`
    }
  ],

  18: [
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>教材给出 K-means 聚类最小化的簇内变异（WCV）目标函数为所有簇内成对点距离平方和除以簇大小：</p>
<div class="math-display">$$\\sum_{k=1}^K \\frac{1}{|C_k|} \\sum_{i, i' \\in C_k} \\sum_{j=1}^p (x_{ij} - x_{i'j})^2$$</div>
<p>请通过代数恒等式证明该目标严格等于各点到其所在簇质心 $\\bar{x}_{kj} = \\frac{1}{|C_k|}\\sum_{i \\in C_k} x_{ij}$ 的距离平方和的 $2$ 倍，即 $2 \\sum_{k=1}^K \\sum_{i \\in C_k} \\sum_{j=1}^p (x_{ij} - \\bar{x}_{kj})^2$。这如何直接解释了 K-means 迭代算法的两步更新法则？</p>`,
      hint: `将 $(x_{ij} - x_{i'j})^2$ 写成 $\\big((x_{ij} - \\bar{x}_{kj}) - (x_{i'j} - \\bar{x}_{kj})\\big)^2$ 展开并对 $i, i' \\in C_k$ 求和，注意 $\\sum_{i \\in C_k}(x_{ij} - \\bar{x}_{kj}) = 0$。`,
      answer: `<p><strong>证明：</strong>对固定簇 $C_k$ 与第 $j$ 维特征展开平方：</p>
<div class="math-display">$$\\sum_{i\\in C_k}\\sum_{i'\\in C_k} \\big((x_{ij}-\\bar{x}_{kj}) - (x_{i'j}-\\bar{x}_{kj})\\big)^2 = |C_k|\\sum_{i\\in C_k}(x_{ij}-\\bar{x}_{kj})^2 + |C_k|\\sum_{i'\\in C_k}(x_{i'j}-\\bar{x}_{kj})^2 - 2\\left(\\sum_{i\\in C_k}(x_{ij}-\\bar{x}_{kj})\\right)\\left(\\sum_{i'\\in C_k}(x_{i'j}-\\bar{x}_{kj})\\right)$$</div>
<p>由于交叉项中的离差之和 $\\sum_{i\\in C_k}(x_{ij} - \\bar{x}_{kj}) = 0$，两边同除以 $|C_k|$ 并对 $j, k$ 求和即得：</p>
<div class="math-display">$$\\frac{1}{|C_k|}\\sum_{i,i'\\in C_k}\\sum_{j=1}^p (x_{ij} - x_{i'j})^2 = 2\\sum_{i\\in C_k}\\sum_{j=1}^p (x_{ij} - \\bar{x}_{kj})^2$$</div>
<p><strong>算法解释：</strong>等价形式直接促成了 K-means 交替最小化两步：（1）固定分配时，令质心等于簇均值使平方和最小；（2）固定质心时，将每个点分给欧氏距离最近的质心使总平方和单调下降。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>已知在 K-means 迭代中，每一步更新质心和重新分配归属都保证目标函数（WCV）单调不增，且可能的划分总数是有限的（至多 $K^n$ 种），因此算法必在有限步内终止。既然如此，为什么 K-means <strong>依然不能保证找到全局最优解</strong>，而必须从多个不同随机初始点重复运行？</p>`,
      hint: `贪心交替下降在遇到"再怎么单步微调都无法降低 WCV，但换个大局划分却能更低"的鞍点/局部极小值时就会停下。`,
      answer: `<p>有限步收敛只保证了算法收敛到一个<strong>局部最优解（Local Optimum）</strong>：只要当前各点正好位于离各自当前质心最近的位置，同时质心又等于当前簇的均值，算法就会停止更新。但全局组合优化是非凸的——若初始随机质心选得不好（例如两个初始质心恰好挤在同一团点内部，而另一个遥远的独立团只分到半个质心），算法就会卡在较差的局部极小值里。</p>
<p>因此标准做法是用不同随机种子运行多次（如 20–50 次），最终挑选出使总 WCV 最小的那一次结果。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>给定两个三维标准化特征向量 $\\vec{x}_1 = (1,\\ 5,\\ -2)$ 与 $\\vec{x}_2 = (4,\\ 1,\\ 0)$。请分别计算两点之间的：<br>
（1）Manhattan 距离（$q = 1$）；<br>
（2）Euclidean 距离（$q = 2$）；<br>
（3）Chebyshev 距离（$q = \\infty$）；<br>
并从数学上说明为什么对任意两点必有 $d_\\infty \\le d_2 \\le d_1$ 成立？</p>`,
      hint: `先算出各分量差的绝对值 $|\\Delta| = (3, 4, 2)$。`,
      answer: `<p>各分量差绝对值为 $|1-4| = 3,\\ |5-1| = 4,\\ |-2-0| = 2$：</p>
<ul>
  <li><strong>Manhattan ($q=1$)：</strong>$d_1 = 3 + 4 + 2 = \\mathbf{9}$。</li>
  <li><strong>Euclidean ($q=2$)：</strong>$d_2 = \\sqrt{3^2 + 4^2 + 2^2} = \\sqrt{9 + 16 + 4} = \\sqrt{29} \\approx \\mathbf{5.385}$。</li>
  <li><strong>Chebyshev ($q=\\infty$)：</strong>$d_\\infty = \\max(3, 4, 2) = \\mathbf{4}$。</li>
</ul>
<p><strong>不等式关系证明：</strong>记 $a_l = |x_{1l} - x_{2l}| \\ge 0$。一方面 $\\max_l a_l = \\sqrt{(\\max_l a_l)^2} \\le \\sqrt{\\sum_l a_l^2}$，故 $d_\\infty \\le d_2$；另一方面 $\\sum_l a_l^2 \\le \\left(\\sum_l a_l\\right)^2$（交叉项 $2a_l a_{l'} \\ge 0$），开方即得 $d_2 \\le d_1$。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>如果忘记对变量标准化，直接在以下数据上做聚类：变量 $X_1$ 是保额（100,000 元到 2,000,000 元），变量 $X_2$ 是年出险次数（0 到 5 次）。请问聚类结果实际上几乎完全由哪个变量主导？为什么有时"不标准化"在聚类中比在普通线性回归中破坏性更直观？</p>`,
      hint: `计算两个样本在 $X_1$ 差 10,000 元时的平方贡献 $(10^4)^2$ vs $X_2$ 差 5 次时的平方贡献 $5^2$。`,
      answer: `<p>聚类结果将几乎<strong>100% 由保额 $X_1$ 主导</strong>，出险次数 $X_2$ 的差异被完全淹没（$100{,}000^2 = 10^{10}$ 对比 $5^2 = 25$，相差近十亿倍）。</p>
<p>在普通线性回归中，自变量缩放会被对应的斜率系数自动逆向吸收（预测值不受影响）；但在无监督聚类与距离计算中，没有目标 $Y$ 来自动校准权重，所有维度在距离公式里被默认赋予了相等的数值尺度地位，因此量纲未对齐会彻底扭曲簇划分。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在 K-means 聚类中，随着预设簇数 $K$ 从 $1$ 逐步增大到样本总数 $n$，簇内总平方和 $\\text{WCV}(K)$ 会如何变化？为什么绝对不能像选最优子集那样"挑使 WCV 最小的 $K$"? 如果选了 $K = n$ 会发生什么？实践中常用什么原则来参考选择 $K$？</p>`,
      hint: `每增加一个簇心都多了一次自由划分机会；当 $K = n$ 时每个点自己成一个簇，质心就是它自己！`,
      answer: `<p><strong>单调性：</strong>随着 $K$ 增大，$\\text{WCV}(K)$ 必然<strong>单调递减</strong>。当 $K = n$ 时，每个观测点独自成为一个单点簇，到自己质心的距离为 $0$，从而 $\\text{WCV}(n) = 0$——但这相当于完全没有进行任何聚类概括（彻底失去降维分组意义）。</p>
<p><strong>选择原则：</strong>不能最小化训练 WCV 来挑 $K$，实践中常结合业务需要，或观察 WCV 随 $K$ 下降曲线的<strong>"肘部（Elbow）"</strong>拐点（超过某 $K$ 后继续增加簇带来的 WCV 降幅急剧变平缓）、以及轮廓系数（Silhouette）等指标综合权衡。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>给定 4 个观测点 $A, B, C, D$ 的成对欧氏距离矩阵如下：</p>
<table>
  <thead><tr><th></th><th>$A$</th><th>$B$</th><th>$C$</th><th>$D$</th></tr></thead>
  <tbody>
    <tr><td>$A$</td><td>$0$</td><td>$2$</td><td>$6$</td><td>$10$</td></tr>
    <tr><td>$B$</td><td>$2$</td><td>$0$</td><td>$5$</td><td>$9$</td></tr>
    <tr><td>$C$</td><td>$6$</td><td>$5$</td><td>$0$</td><td>$4$</td></tr>
    <tr><td>$D$</td><td>$10$</td><td>$9$</td><td>$4$</td><td>$0$</td></tr>
  </tbody>
</table>
<p>请分别采用 <strong>Single linkage（单连接）</strong> 与 <strong>Complete linkage（完全连接）</strong> 执行凝聚式层次聚类，写出每一步合并的簇以及对应树状图（Dendrogram）的合并高度。两种连接方式在最后一步合并 $\\{A, B\\}$ 与 $\\{C, D\\}$ 时的高度差是多少？</p>`,
      hint: `第 1 步两者都会先合并最近的 $(A, B)$（高度 2），接着合并 $(C, D)$（高度 4）；关键在最后合并 $\\{A, B\\}$ 与 $\\{C, D\\}$ 时分别取 4 个跨簇距离中的最小值 vs 最大值！`,
      answer: `<p><strong>第 1、2 步（两者相同）：</strong></p>
<ol>
  <li>最小距离为 $d(A, B) = 2$，首先合并为 $\\{A, B\\}$，合并高度 $= \\mathbf{2}$。</li>
  <li>剩余簇距离中，$d(C, D) = 4$ 最小（因跨簇距离均 $\\ge 5$），合并为 $\\{C, D\\}$，合并高度 $= \\mathbf{4}$。</li>
</ol>
<p><strong>第 3 步合并 $\\{A, B\\}$ 与 $\\{C, D\\}$（4 个跨簇距离分别为 $d(A,C)=6, d(A,D)=10, d(B,C)=5, d(B,D)=9$）：</strong></p>
<ul>
  <li><strong>Single linkage（取最小）：</strong>合并高度 $= \\min(6, 10, 5, 9) = \\mathbf{5}$。</li>
  <li><strong>Complete linkage（取最大）：</strong>合并高度 $= \\max(6, 10, 5, 9) = \\mathbf{10}$。</li>
</ul>
<p>最后一步的合并高度相差 $10 - 5 = \\mathbf{5}$。</p>`
    },
    {
      type: '方法对比',
      difficulty: '进阶',
      question: `<p>在层次聚类中，为什么 <strong>Single linkage（单连接）</strong> 容易产生著名的<strong>"链条效应（Chaining effect）"</strong>而导致大而松散的细长簇，而 <strong>Complete linkage</strong> 与 <strong>Ward's linkage</strong> 通常得到更紧凑平衡的树状结构？</p>`,
      hint: `只要两个大团边缘之间隔着一连串零星过渡点，单连接会怎么把它们像锁链一样串起来？`,
      answer: `<p><strong>链条效应机理：</strong>Single linkage 仅看两簇中"最接近的那一对点"。只要两个原本相距很远的核心团块之间零星散落着几个桥梁点（距离依次较近），单连接就会逐个把边缘点接上去，最终在较低高度就把两个明显不同的大团强行串联成一个细长松散的单一簇。</p>
<p><strong>Complete / Ward 机制：</strong>Complete linkage 要求两簇间"最远点"也足够近，强制簇呈现紧致球状分布；Ward's linkage 则每次挑选使合并后簇内平方和（与 K-means 同源）增量最小的组合，天然倾向于生成大小和方差均衡的紧凑簇。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>第 18.3 节强调："<strong>层次聚类合并不可逆</strong>"。请说明这意味着什么，它和 K-means 的迭代调整机制有何核心差异？在实际做大规模数据集探索时，什么场景更适合层次聚类，什么场景更适合 K-means？</p>`,
      hint: `如果在层次聚类早期（低高度）把两个点合并进同一个簇，后面随着簇不断变大，它还有机会跳槽到隔壁簇吗？`,
      answer: `<p><strong>合并不可逆含义：</strong>在自底向上的凝聚层次聚类中，一旦两个观测在较底层被合并到同一个簇，在后续直至根节点的全部合并步骤中它们将<strong>永远绑定在一起</strong>，无法像 K-means 那样在质心漂移后重新跨簇分配（早期的一步局部误合并无法后期纠正）。</p>
<p><strong>适用场景对比：</strong></p>
<ul>
  <li><strong>层次聚类：</strong>无需提前预设 $K$，一次输出完整多尺度树状图（Dendrogram）便于任何高度切割，适合中小样本量探索层次结构；缺点是计算复杂度较高（通常 $O(n^2)$ 至 $O(n^3)$）。</li>
  <li><strong>K-means：</strong>必须预先指定 $K$，但允许样本在迭代中跨簇自由重新归位，计算复杂度接近线性 $O(n)$，适合大规模样本切分。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>请判断以下两个关于聚类结果解读的说法是否正确，并解释理由：<br>
（1）"K-means 输出把客户分为 1、2、3 组，说明第 3 组的风险严格大于第 2 组、第 2 组大于第 1 组。"<br>
（2）"在层次聚类树状图（Dendrogram）中，横轴上靠得很近的两片叶子节点，一定比横轴上相距很远的两片叶子更相似。"</p>`,
      hint: `（1）聚类标签只是名义编号；（2）注意树状图中每个分叉节点的左右两支是可以像风铃/活动挂饰一样随意水平对调旋转的！判断两片叶子的相似度要看什么？`,
      answer: `<p><strong>（1）错误：</strong>聚类编号 $\{1, 2, 3\}$ 仅仅是名义标签（受初始种子影响），没有任何大小或优劣序次含义，任意置换标签对应的划分完全等价。</p>
<p><strong>（2）错误（高频考题陷阱！）：</strong>因为树状图每个合并节点的左右分支都可以围绕垂直主干任意水平翻转（不改变任何聚类关系），两个本身非常相似的点完全可能因为中间节点翻转而站在横轴左右两侧看起来离得很远！</p>
<p><strong>正确读图法：</strong>衡量树状图中两个观测点相似与否，只能看<strong>它们最早在哪个垂直高度（Merge Height）融合到同一分支</strong>，绝不能看它们沿横轴排布的水平距离。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '挑战',
      question: `<p>若数据集中存在 1 个在多个维度上极度偏离主群的离群客户（Outlier），分别用 <strong>K-means（$K=3$）</strong>、<strong>Single-linkage 层次聚类（切分为 3 簇）</strong> 与 <strong>Complete-linkage 层次聚类（切分为 3 簇）</strong> 进行聚类，这三种方法通常会如何对待这个离群点？会对正常簇划分产生什么影响？</p>`,
      hint: `K-means 极易被平方距离诱惑去为离群点专门浪费一个簇名额（或被它拽歪质心）；Single linkage 更是会一直把离群点留到最高处最后才合并！`,
      answer: `<p>由于基础 K-means 和标准层次聚类都要求将<strong>所有观测强制分配到某个簇中</strong>（无法将其标记为"噪声剔除"）：</p>
<ul>
  <li><strong>K-means：</strong>由于目标最小化距离<strong>平方和</strong>，极远离群点贡献的平方代价巨大，往往会独占 1 个宝贵的簇名额（导致剩下正常样本只能挤在 $K-1=2$ 个簇里），或者把所归属簇的质心严重拽偏。</li>
  <li><strong>Single / Complete linkage：</strong>在自底向上合并过程中，离群点到任何主群的距离都非常大，因此它在树状图底部一直孤立，直到接近根节点的高处才最终被合并——若恰好按顶部切成 $K=3$ 簇，该离群点同样极可能独自占掉一个单点簇，使原有 3 个正常核心簇被迫在更低层提前合并掉两个。</li>
</ul>
<p>因此，在聚类前通过箱线图/PCA 双标图识别并审慎处理极端离群值非常重要。</p>`
    }
  ],

  19: [
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>给出<strong>弱平稳性（Weak Stationarity）</strong>的三条数学条件，并逐一检验以下两个时间序列是否弱平稳：<br>
（1）$y_t = 5 + 0.3t + \\varepsilon_t$，其中 $\\varepsilon_t \\stackrel{\\text{i.i.d.}}{\\sim} N(0, \\sigma^2)$；<br>
（2）$y_t = (-1)^t \\varepsilon_t$，其中 $\\varepsilon_t \\stackrel{\\text{i.i.d.}}{\\sim} N(0, \\sigma^2)$；<br>
（3）$y_t = \\sigma_t \\varepsilon_t$，其中 $\\varepsilon_t \\stackrel{\\text{i.i.d.}}{\\sim} N(0, 1)$，但偶数期 $\\sigma_t = 2$、奇数期 $\\sigma_t = 1$。</p>`,
      hint: `依次检查 $\\mathbb{E}[y_t]$ 是否常数、$\\mathrm{Var}(y_t)$ 是否常数、以及 $\\mathrm{Cov}(y_t, y_{t-k})$ 是否只依赖滞后 $k$ 而不依赖 $t$。`,
      answer: `<p><strong>弱平稳三大条件：</strong>（i）$\\mathbb{E}[y_t] = \\mu$ 恒定；（ii）$\\mathrm{Var}(y_t) = \\gamma_0 \\lt \\infty$ 恒定；（iii）$\\mathrm{Cov}(y_t, y_{t-k})$ 仅是滞后 $k$ 的函数，与时间 $t$ 无关。</p>
<ul>
  <li><strong>（1）非平稳：</strong>均值 $\\mathbb{E}[y_t] = 5 + 0.3t$ 随时间线性增长，违反均值恒定条件（尽管方差和自协方差恒定）。</li>
  <li><strong>（2）弱平稳：</strong>$\\mathbb{E}[y_t] = (-1)^t\\mathbb{E}[\\varepsilon_t] = 0$；$\\mathrm{Var}(y_t) = (-1)^{2t}\\sigma^2 = \\sigma^2$；当 $k \\neq 0$ 时 $\\mathrm{Cov}(y_t, y_{t-k}) = (-1)^{2t-k}\\mathrm{Cov}(\\varepsilon_t, \\varepsilon_{t-k}) = 0$。三条全部满足！</li>
  <li><strong>（3）非平稳：</strong>偶数期方差为 $4$，奇数期方差为 $1$，违反方差恒定条件。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>勘误表中专门指出：对于白噪声序列 $y_t \\sim \\text{WN}(\\mu, \\sigma^2)$（$\\sigma^2 \\gt 0$），未来第 $l$ 期的最优预测是样本均值 $\\hat{y}_{T+l} = \\bar{y}$，而<strong>绝对不是</strong>最后一个观测值 $y_T$。<br>
（1）如果有人误用"朴素预测 $\\tilde{y}_{T+l} = y_T$"来预测白噪声，假设已知真实均值 $\\mu = 0$ 且样本足够大（$\\bar{y} \\approx 0$），那么朴素预测的预测误差方差 $\\mathrm{Var}(y_{T+l} - y_T)$ 是最优预测误差方差 $\\mathrm{Var}(y_{T+l} - \\mu)$ 的多少倍？<br>
（2）白噪声的预测区间 $\\bar{y} \\pm t_{T-1, 1-\\alpha/2}\\,s_y\\sqrt{1 + \\frac{1}{T}}$ 宽度会随预测期数 $l$ 增大而变宽吗？为什么？</p>`,
      hint: `（1）由于 $y_{T+l}$ 与 $y_T$ 独立，方差等于两项方差相加！（2）公式里有 $l$ 吗？`,
      answer: `<p><strong>（1）误差方差翻倍：</strong></p>
<ul>
  <li>最优预测（用均值）的误差方差：$\\mathrm{Var}(y_{T+l} - \\mu) = \\sigma^2$。</li>
  <li>朴素预测（用 $y_T$）的误差方差：因白噪声无记忆性，$y_{T+l}$ 与 $y_T$ 独立，故 $\\mathrm{Var}(y_{T+l} - y_T) = \\mathrm{Var}(y_{T+l}) + \\mathrm{Var}(y_T) = \\sigma^2 + \\sigma^2 = \\mathbf{2\\sigma^2}$——方差平白<strong>翻倍（高出 100%）</strong>！</li>
</ul>
<p><strong>（2）预测区间与 $l$ 无关：</strong>不会变宽。白噪声是平稳且无序列相关的，无论看未来 1 期还是 100 期，每一期都独立同分布地围绕常数均值波动，预测不确定性保持恒定 $\\sqrt{1 + 1/T}\\,s_y$（仅包含均值估计误差 $1/T$ 与单期噪声 $1$）。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知带漂移随机游走模型 $y_t = y_{t-1} + c_t$（$t \\ge 1$），其中初始水平 $y_0 = 100$，白噪声步长 $c_t$ 的均值 $\\mu_c = 2.0$、方差 $\\sigma_c^2 = 9.0$。<br>
（1）求在 $t = 0$ 时刻预期的第 $25$ 期条件均值 $\\mathbb{E}[y_{25}]$ 与方差 $\\mathrm{Var}(y_{25})$；<br>
（2）观测到截止第 $T = 50$ 期数据为 $y_{50} = 210$，且历史差分 $c_t$ 的样本均值 $\\bar{c} = 2.1$、样本标准差 $s_c = 3.0$。请计算第 $54$ 期（$l = 4$ 步前瞻）的点预测 $\\hat{y}_{54}$ 与近似 $95\\%$ 预测区间。</p>`,
      hint: `（1）直接代入 $\\mathbb{E}[y_t] = y_0 + t\\mu_c,\\ \\mathrm{Var}(y_t) = t\\sigma_c^2$；（2）套用 $y_T + l\\bar{c} \\pm 2 s_c\\sqrt{l}$。`,
      answer: `<p><strong>（1）理论均值与方差：</strong></p>
<ul>
  <li>$\\mathbb{E}[y_{25}] = 100 + 25 \\times 2.0 = \\mathbf{150}$；</li>
  <li>$\\mathrm{Var}(y_{25}) = 25 \\times 9.0 = \\mathbf{225}$（标准差为 $15$）。</li>
</ul>
<p><strong>（2）4 步前瞻点预测与 95% 预测区间（$l = 4$）：</strong></p>
<ul>
  <li>点预测：$\\hat{y}_{54} = y_{50} + 4\\bar{c} = 210 + 4 \\times 2.1 = \\mathbf{218.4}$；</li>
  <li>预测标准误：$s_c \\sqrt{l} = 3.0 \\times \\sqrt{4} = 6.0$；</li>
  <li>95% 预测区间：$218.4 \\pm 2 \\times 6.0 = \\mathbf{[206.4,\\ 230.4]}$。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '挑战',
      question: `<p>将以下两个含趋势的时间序列模型进行深度对比：<br>
模型 A（<strong>确定性线性趋势</strong>）：$y_t = \\beta_0 + \\beta_1 t + \\varepsilon_t$；<br>
模型 B（<strong>带漂移随机游走</strong>）：$y_t = y_0 + \\mu_c t + \\sum_{j=1}^t \\varepsilon_j$（其中 $\\beta_1 = \\mu_c$，且 $\\varepsilon_t$ 均为方差 $\\sigma^2$ 的白噪声）。<br>
请从以下四个维度对比两者：（1）均值函数；（2）方差随时间 $t$ 的变化；（3）第 10 期遭受一次正冲击 $\\varepsilon_{10} = +10$ 对第 50 期取值的影响是永久的还是暂时的？（4）使序列平稳化各自应当采用去趋势（Detrending）还是差分（Differencing）？</p>`,
      hint: `观察模型 A 中第 10 期的误差 $\\varepsilon_{10}$ 只出现在 $t=10$，而模型 B 中 $\\varepsilon_{10}$ 被一直累加到 $t=50$！`,
      answer: `<p><strong>全面对比：</strong></p>
<ol>
  <li><strong>均值函数：</strong>当 $\\beta_0 = y_0,\\ \\beta_1 = \\mu_c$ 时，两者均值完全相同（$\\mathbb{E}[y_t] = y_0 + \\mu_c t$）。</li>
  <li><strong>方差演变：</strong>模型 A 方差<strong>恒定为 $\\sigma^2$</strong>（围绕直线趋势波动）；模型 B 方差为 <strong>$t\\sigma^2$</strong>，随时间线性发散，越来越宽。</li>
  <li><strong>冲击持久性（核心区别）：</strong>模型 A 中 $\\varepsilon_{10} = +10$ 仅影响 $y_{10}$，下一期立即回归趋势线（<strong>暂时性冲击</strong>）；模型 B 中 $\\varepsilon_{10} = +10$ 永久融入基底 $y_{10}, y_{11}, \\dots, y_{50}$（<strong>永久性冲击</strong>，随机游走具有无限记忆）。</li>
  <li><strong>平稳化方法（Filter）：</strong>模型 A 应做<strong>去趋势</strong>（减去线性回归趋势 $\\hat{\\beta}_0 + \\hat{\\beta}_1 t$ 即恢复平稳白噪声；若强行差分反而引入多余的 MA 负相关）；模型 B 必须做<strong>一阶差分</strong>（$y_t - y_{t-1} = \\mu_c + \\varepsilon_t$ 立即变为平稳白噪声）。</li>
</ol>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在分析宏观保费总收入或股票价格指数时间序列时，实务中最经典的预处理过滤（Filtering）步骤是"<strong>先取自然对数 $\\ln y_t$，再做一阶差分 $\\Delta \\ln y_t = \\ln y_t - \\ln y_{t-1}$</strong>"。请说明这两个操作各自起什么作用，顺序为什么不能随便颠倒？</p>`,
      hint: `（1）对数把乘法/指数增长变成加法/线性增长，同时稳定随水平放大的方差；（2）一阶差分消除趋势并转化为收益率；另外负的差分值还能取对数吗？`,
      answer: `<p><strong>两步各自作用：</strong></p>
<ol>
  <li><strong>取对数（$\\ln y_t$）：</strong>一方面把指数复利增长（如 $y_t = y_0 e^{rt}$）拉直为线性趋势；另一方面如果波动幅度与序列水平成正比（异方差，指数增长常见特征），取对数能有效<strong>稳定方差（variance stabilization）</strong>。</li>
  <li><strong>一阶差分（$\\Delta \\ln y_t$）：</strong>消除对数序列里的线性趋势/随机游走单位根，转化成平稳的连续对数增长率（近似百分比收益率）。</li>
</ol>
<p><strong>不可颠倒原因：</strong>一阶差分 $\\Delta y_t$ 经常出现负数或 0，无法再取实对数；只有先取对数（要求 $y_t \\gt 0$）再差分才有明确意义。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>已知一个长度为 $T = 4$ 的时间序列观测值为：$y_1 = 2,\\ y_2 = 4,\\ y_3 = 6,\\ y_4 = 4$。请按照第 19.2 节的公式计算：<br>
（1）样本均值 $\\bar{y}$ 与样本方差 $s^2$；<br>
（2）滞后 1 阶样本自相关系数 $r_1$（注意分子求和范围是 $t = 2$ 到 $4$，分母是全部 $t = 1$ 到 $4$ 的总离差平方和）。</p>`,
      hint: `套用 $r_k = \\frac{\\sum_{t=k+1}^T (y_{t-k} - \\bar{y})(y_t - \\bar{y})}{\\sum_{t=1}^T (y_t - \\bar{y})^2}$。`,
      answer: `<p><strong>（1）均值与方差：</strong>$\\bar{y} = \\frac{2 + 4 + 6 + 4}{4} = \\mathbf{4}$。各期离差 $(y_t - \\bar{y})$ 依次为 $(-2,\\ 0,\\ +2,\\ 0)$。</p>
<ul>
  <li>总离差平方和 $\\sum_{t=1}^4 (y_t - \\bar{y})^2 = (-2)^2 + 0^2 + 2^2 + 0^2 = 8$；</li>
  <li>样本方差 $s^2 = \\frac{8}{4 - 1} = \\frac{8}{3} \\approx \\mathbf{2.667}$。</li>
</ul>
<p><strong>（2）滞后 1 阶自相关 $r_1$：</strong>分子有 $T - 1 = 3$ 个乘积项：</p>
<div class="math-display">$$\\sum_{t=2}^4 (y_{t-1} - \\bar{y})(y_t - \\bar{y}) = (-2)(0) + (0)(2) + (2)(0) = 0 \\implies r_1 = \\frac{0}{8} = \\mathbf{0}$$</div>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在判断一个原本有趋势的非平稳序列是否确实属于"随机游走"时，第 19.4 节列出了四条辨识特征，其中包括："<strong>差分后的序列的标准差显著低于原序列</strong>"。请思考：为什么随机游走的一阶差分标准差会显著低于原序列，而如果对一个本来就是<strong>独立同分布的白噪声</strong>误做一阶差分，差分序列的标准差反而会怎样变化？</p>`,
      hint: `如果 $y_t$ 本身是方差为 $\\sigma^2$ 的白噪声，计算 $\\mathrm{Var}(y_t - y_{t-1})$！`,
      answer: `<p><strong>随机游走情况：</strong>对随机游走 $y_t$，原序列方差随时间累计放大（$\\mathrm{Var}(y_t) = t\\sigma_c^2$），而一阶差分 $y_t - y_{t-1} = c_t$ 消除累积后方差仅为 $\\sigma_c^2$，因此差分后标准差会急剧降低。</p>
<p><strong>白噪声误差分（过度差分 Over-differencing）：</strong>若原序列本身就是平稳白噪声 $y_t \\sim \\text{WN}(\\mu, \\sigma^2)$，则其差分方差为：</p>
<div class="math-display">$$\\mathrm{Var}(y_t - y_{t-1}) = \\mathrm{Var}(y_t) + \\mathrm{Var}(y_{t-1}) = 2\\sigma^2$$</div>
<p>标准差反而<strong>放大为原来的 $\\sqrt{2} \\approx 1.414$ 倍</strong>（且自相关变成 $-0.5$）！因此比较差分前后的标准差是防止"过度差分"的重要检验手段。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>在第 19.5 节的<strong>控制图（Control charts）</strong>监控中，如果正常平稳过程服从 $N(\\mu, \\sigma^2)$，将上下控制限分别设定为 $\\mu \\pm 2\\sigma$ 与 $\\mu \\pm 3\\sigma$。<br>
（1）在过程完全处于受控状态时，使用 $\\pm 2\\sigma$ 线相比 $\\pm 3\\sigma$ 线大约每多少个观测就会出现一次"误报警（第一类错误）"？<br>
（2）为什么工业与精算运营监控中常在两者之间做权衡？</p>`,
      hint: `利用标准正态分布 $P(|Z| \\gt 2) \\approx 4.55\\%$ 与 $P(|Z| \\gt 3) \\approx 0.27\\%$。`,
      answer: `<p><strong>（1）误报警频率对比：</strong></p>
<ul>
  <li><strong>$\\pm 2\\sigma$ 控制限：</strong>单期超出概率约 $4.55\\%$，平均每 $1/0.0455 \\approx \\mathbf{22}$ 期就会有 1 次误报警；</li>
  <li><strong>$\\pm 3\\sigma$ 控制限：</strong>单期超出概率仅约 $0.27\\%$，平均每 $1/0.0027 \\approx \\mathbf{370}$ 期才会有 1 次误报警。</li>
</ul>
<p><strong>（2）权衡：</strong>收窄控制限（$\\pm 2\\sigma$）对微小均值漂移反应更灵敏（降低漏报率/第二类错误），但频繁误报警消耗调查成本；放宽到 $\\pm 3\\sigma$ 极大减少了虚假报警，但小幅异常可能需要更久才被察觉。</p>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>在测试期 $T_1+1$ 到 $T$ 共 $3$ 个评估点上，真实值与模型预测值分别为：$(y_1=50, \\hat{y}_1=40)$、$(y_2=100, \\hat{y}_2=110)$、$(y_3=200, \\hat{y}_3=180)$（其中预测误差定义为 $e_t = y_t - \\hat{y}_t$）。请计算全部五个预测评估指标：<strong>ME、MPE、MSE、MAE、MAPE</strong>，并结合结果说明为什么只汇报 ME 会严重误导决策者？</p>`,
      hint: `先列出三个误差 $e_1 = +10,\\ e_2 = -10,\\ e_3 = +20$（注意若把第二点改成 $e_2 = -30$ 效果更极端，本题中 $+10$ 与 $-10$ 已经部分抵消！）。`,
      answer: `<p>三个预测误差依次为：$e_1 = +10,\\ e_2 = -10,\\ e_3 = +20$；相对百分比误差 $e_t/y_t$ 依次为 $+20\\%,\\ -10\\%,\\ +10\\%$。</p>
<ul>
  <li>$\\text{ME} = \\frac{10 - 10 + 20}{3} = \\frac{20}{3} \\approx \\mathbf{6.67}$；</li>
  <li>$\\text{MPE} = \\frac{100}{3}(0.20 - 0.10 + 0.10) \\approx \\mathbf{6.67\\%}$；</li>
  <li>$\\text{MSE} = \\frac{10^2 + (-10)^2 + 20^2}{3} = \\frac{600}{3} = \\mathbf{200}$；</li>
  <li>$\\text{MAE} = \\frac{|10| + |-10| + |20|}{3} = \\frac{40}{3} \\approx \\mathbf{13.33}$；</li>
  <li>$\\text{MAPE} = \\frac{100}{3}(0.20 + 0.10 + 0.10) \\approx \\mathbf{13.33\\%}$。</li>
</ul>
<p><strong>ME 的缺陷：</strong>ME（以及 MPE）仅仅度量<strong>预测偏差（有无系统性高估或低估）</strong>，因为正负误差会相互抵消（例如 $+100$ 和 $-100$ 的 ME 为 0，看似完美但实际误差巨大！）。衡量实际预测精准度必须看取绝对值或平方后的 MAE、MSE 或 MAPE。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>对比预测评估指标中的 <strong>MSE</strong>、<strong>MAE</strong> 与 <strong>MAPE</strong>：在什么实际情况下 MAPE 会完全失效（无法计算或严重扭曲）？而在面对偶发极端大额误差时，MSE 与 MAE 哪个对离群误差更敏感？</p>`,
      hint: `观察 MAPE 公式的分母 $y_t$！当真实观测 $y_t = 0$ 或非常接近 0 时会怎样？`,
      answer: `<p><strong>MAPE 的失效场景：</strong>MAPE 的分母是真实值 $y_t$。如果数据中出现 $y_t = 0$（例如某天理赔次数为 0，或净现金流为 0），MAPE 会出现<strong>除以 0 而无定义</strong>；若 $y_t$ 非常接近 0（如 $0.01$），极小的绝对误差也会被分母放大成成千上万的百分比，严重扭曲总体评估。</p>
<p><strong>离群误差敏感度：</strong><strong>MSE 对大额离群误差更敏感</strong>，因为误差经过了平方放大（误差翻倍、惩罚变 4 倍）；而 MAE 对误差线性加权，对个别异常脉冲更稳健。</p>`
    }
  ],

  20: [
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>考虑一阶自回归模型 $\\text{AR}(1)$：$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t$，其中 $\\varepsilon_t \\stackrel{\\text{i.i.d.}}{\\sim} \\text{WN}(0, \\sigma_\\varepsilon^2)$。假设该过程是弱平稳的（$|\\beta_1| \\lt 1$），请直接利用平稳性条件（均值、方差与自协方差不随时间改变）推导证明：</p>
<div class="math-display">$$(1)\\ \\mathbb{E}[y_t] = \\frac{\\beta_0}{1 - \\beta_1};\\qquad (2)\\ \\mathrm{Var}(y_t) = \\frac{\\sigma_\\varepsilon^2}{1 - \\beta_1^2};\\qquad (3)\\ \\rho_k = \\beta_1^k\\ (k \\ge 0)$$</div>`,
      hint: `分别对等式两边取期望、求方差（注意 $\\varepsilon_t$ 与过去 $y_{t-1}$ 独立！），再在中心化式子两边同乘 $(y_{t-k} - \\mu)$ 后取期望。`,
      answer: `<p><strong>（1）平稳均值：</strong>两边取期望并令 $\\mathbb{E}[y_t] = \\mathbb{E}[y_{t-1}] = \\mu$：</p>
<div class="math-display">$$\\mu = \\beta_0 + \\beta_1 \\mu + 0 \\implies \\mu = \\frac{\\beta_0}{1 - \\beta_1}\\quad (\\text{要求 } \\beta_1 \\neq 1)$$</div>
<p><strong>（2）平稳方差：</strong>因 $\\varepsilon_t$ 独立于过去历史 $y_{t-1}$，且令 $\\mathrm{Var}(y_t) = \\mathrm{Var}(y_{t-1}) = \\gamma_0$：</p>
<div class="math-display">$$\\gamma_0 = \\beta_1^2 \\gamma_0 + \\sigma_\\varepsilon^2 \\implies \\gamma_0 = \\frac{\\sigma_\\varepsilon^2}{1 - \\beta_1^2}$$</div>
<p>（由于方差必须为有限正数，要求 $1 - \\beta_1^2 \\gt 0 \\iff |\\beta_1| \\lt 1$，这就是平稳性的充要条件）。</p>
<p><strong>（3）自相关函数：</strong>将模型写成中心化形式 $y_t - \\mu = \\beta_1(y_{t-1} - \\mu) + \\varepsilon_t$，对 $k \\ge 1$ 两边同乘 $(y_{t-k} - \\mu)$ 取期望（因 $\\mathbb{E}[\\varepsilon_t(y_{t-k} - \\mu)] = 0$）：</p>
<div class="math-display">$$\\gamma_k = \\beta_1 \\gamma_{k-1} \\implies \\rho_k = \\frac{\\gamma_k}{\\gamma_0} = \\beta_1 \\rho_{k-1} = \\dots = \\beta_1^k$$</div>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>对某长度为 $T = 100$ 的季度赔付率时间序列拟合 $\\text{AR}(1)$ 模型，测得样本均值 $\\bar{y} = 20.0$，滞后 1 阶样本自相关 $r_1 = 0.60$，且估计出扰动项残差方差 $s^2 = \\widehat{\\mathrm{Var}}(\\varepsilon_t) = 16.0$。<br>
（1）利用教材近似公式估算系数 $b_1$ 与 $b_0$；<br>
（2）在计算残差方差 $s^2 = \\frac{1}{T-3}\\sum_{t=2}^T (e_t - \\bar{e})^2$ 时，为什么分母是 $T - 3$ 而不是 $T - 2$？<br>
（3）预测该平稳过程的理论滞后 3 阶自相关 $\\rho_3$ 与序列的无条件平稳方差 $\\mathrm{Var}(y_t)$。</p>`,
      hint: `（1）$b_1 \\approx r_1,\\ b_0 \\approx \\bar{y}(1 - r_1)$；（2）求和起于 $t = 2$，本身只有 $T - 1$ 项！`,
      answer: `<p><strong>（1）系数估计：</strong></p>
<ul>
  <li>$b_1 \\approx r_1 = \\mathbf{0.60}$；</li>
  <li>$b_0 \\approx \\bar{y}(1 - r_1) = 20.0 \\times (1 - 0.60) = \\mathbf{8.0}$。</li>
</ul>
<p><strong>（2）自由度 $T - 3$ 的来源：</strong>因为自回归需要用 $y_{t-1}$ 解释 $y_t$，第 1 个观测 $y_1$ 没有滞后期 $y_0$，因此实际参与回归拟合的观测对只有 $T - 1$ 个（$t = 2, \\dots, T$）；在这 $T - 1$ 个残差中，又估计了 $b_0$ 与 $b_1$ 两个参数（用掉 2 个自由度），故剩余 $(T - 1) - 2 = \\mathbf{T - 3}$ 个自由度。</p>
<p><strong>（3）高阶自相关与平稳方差：</strong></p>
<ul>
  <li>$\\rho_3 = b_1^3 = 0.60^3 = \\mathbf{0.216}$；</li>
  <li>$\\widehat{\\mathrm{Var}}(y_t) = \\frac{s^2}{1 - b_1^2} = \\frac{16.0}{1 - 0.36} = \\frac{16.0}{0.64} = \\mathbf{25.0}$。</li>
</ul>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>分析 $\\text{AR}(1)$ 模型 $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t$ 在不同参数区域下呈现的序列动力学行为：<br>
（1）对比 $\\beta_1 = +0.90$ 与 $\\beta_1 = -0.90$ 的时间序列图像特征与自相关衰减形态；<br>
（2）勘误表中补充了 $\\beta_1 = 1$ 的情形：什么时候它是纯随机游走，什么时候是带漂移随机游走？如果 $\\beta_1 = -1.2$ 会出现什么现象？</p>`,
      hint: `负的 $\\beta_1$ 导致 $\\rho_k = (-0.9)^k$ 正负交替振荡！而 $|\\beta_1| \\gt 1$ 导致指数爆炸。`,
      answer: `<p><strong>（1）正 vs 负强自相关：</strong></p>
<ul>
  <li>$\\beta_1 = +0.90$：强正自相关，邻近点倾向于同侧延续，序列呈现<strong>缓慢平滑的漂移/长波</strong>，自相关 $\\rho_k = 0.9^k$ 单调指数衰减。</li>
  <li>$\\beta_1 = -0.90$：强负自相关，本期高于均值则下期倾向于猛烈跌破均值，序列呈现<strong>剧烈的正负交替锯齿振荡</strong>，自相关 $\\rho_k = (-0.9)^k$ 正负交错衰减（虽剧烈抖动但依然弱平稳！）。</li>
</ul>
<p><strong>（2）边界与非平稳区：</strong></p>
<ul>
  <li>当 $\\beta_1 = 1$ 且 $\\beta_0 = 0$ 时，退化为<strong>纯随机游走</strong>；若 $\\beta_1 = 1$ 但 $\\beta_0 \\neq 0$，则为<strong>带漂移的随机游走</strong>（漂移量为 $\\beta_0$）。</li>
  <li>当 $\\beta_1 = -1.2$（$|\\beta_1| \\gt 1$）时，过程<strong>非平稳且发散</strong>，表现为振幅呈 $1.2^t$ 指数爆炸的正负剧烈振荡。</li>
</ul>`
    },
    {
      type: '计算应用',
      difficulty: '进阶',
      question: `<p>对一条长度为 $T = 144$ 的时间序列计算样本自相关，测得 $r_1 = 0.22,\\ r_2 = -0.10,\\ r_3 = 0.05$。<br>
（1）请分别用统计量 $\\sqrt{T}\\,r_k$ 对 $k = 1, 2, 3$ 进行白噪声检验（原假设 $H_0: \\rho_k = 0$，双侧 $\\alpha = 0.05$ 临界值 $z_{0.975} \\approx 1.96$ 或经验法则 $2$）；<br>
（2）为什么勘误表中把原笔记的 "$H_0: \\rho_0 = 0$" 修正为 "$H_0: \\rho_k = 0$"？$\\rho_0$ 恒等于多少？</p>`,
      hint: `$\\sqrt{144} = 12$；检验统计量为 $12 \\cdot r_k$。任何时间序列的第 0 阶自相关是自己和自己的相关性！`,
      answer: `<p><strong>（1）白噪声检验（$\\sqrt{T} = 12$）：</strong></p>
<ul>
  <li>$k = 1$：$|\\sqrt{144} \\cdot 0.22| = 12 \\times 0.22 = \\mathbf{2.64} \\gt 2$，<strong>拒绝 $H_0$</strong>，存在显著的 1 阶自相关，不是白噪声！</li>
  <li>$k = 2$：$|12 \\times (-0.10)| = \\mathbf{1.20} \\lt 1.96$，不能拒绝 $\\rho_2 = 0$；</li>
  <li>$k = 3$：$|12 \\times 0.05| = \\mathbf{0.60} \\lt 1.96$，不能拒绝 $\\rho_3 = 0$。</li>
</ul>
<p><strong>（2）勘误说明：</strong>任何平稳时间序列的第 0 阶自相关 $\\rho_0 = \\mathrm{Corr}(y_t, y_t) \\equiv \\mathbf{1}$ 恒成立，检验 $H_0: \\rho_0 = 0$ 在数学上毫无意义。白噪声检验的对象是所有非零滞后阶数 $k \\ge 1$。</p>`
    },
    {
      type: '计算应用',
      difficulty: '挑战',
      question: `<p>已知拟合好的平稳 $\\text{AR}(1)$ 模型为：$\\hat{y}_t = 4 + 0.5 y_{t-1}$，残差标准差 $s = 2.0$，当前最后一期观测值 $y_T = 16$。请逐期递推并计算：<br>
（1）1 步、2 步与 3 步点预测 $\\hat{y}_{T+1},\\ \\hat{y}_{T+2},\\ \\hat{y}_{T+3}$；<br>
（2）1 步、2 步与 3 步预测误差的估计方差 $\\widehat{\\mathrm{Var}}(y_{T+k} - \\hat{y}_{T+k}) = s^2 \\sum_{t=1}^k b_1^{2(t-1)}$，以及对应的 $95\\%$ 预测区间（用 $\\pm 2\\,\\text{SE}$ 近似）。</p>`,
      hint: `注意 2 步预测需把 $\\hat{y}_{T+1}$ 代入方程作为递推起点；方差和式中 $b_1^{2(t-1)}$ 依次是 $1, 0.5^2, 0.5^4$。`,
      answer: `<p><strong>（1）递推点预测：</strong></p>
<ul>
  <li>$\\hat{y}_{T+1} = 4 + 0.5(16) = \\mathbf{12.0}$；</li>
  <li>$\\hat{y}_{T+2} = 4 + 0.5(12.0) = \\mathbf{10.0}$；</li>
  <li>$\\hat{y}_{T+3} = 4 + 0.5(10.0) = \\mathbf{9.0}$。（可见逐步向长期均衡均值 $\\frac{4}{1-0.5} = 8$ 回归！）</li>
</ul>
<p><strong>（2）预测误差方差与 95% 预测区间（$s^2 = 4$）：</strong></p>
<ul>
  <li>$k = 1$：$\\text{Var}_1 = 4(1) = \\mathbf{4}$，$\\text{SE}_1 = 2.0$，95% PI $= 12.0 \\pm 4.0 = \\mathbf{[8.0,\\ 16.0]}$。</li>
  <li>$k = 2$：$\\text{Var}_2 = 4(1 + 0.5^2) = 4(1.25) = \\mathbf{5.0}$，$\\text{SE}_2 = \\sqrt{5} \\approx 2.236$，95% PI $= 10.0 \\pm 4.47 = \\mathbf{[5.53,\\ 14.47]}$。</li>
  <li>$k = 3$：$\\text{Var}_3 = 4(1 + 0.25 + 0.0625) = 4(1.3125) = \\mathbf{5.25}$，$\\text{SE}_3 = \\sqrt{5.25} \\approx 2.291$，95% PI $= 9.0 \\pm 4.58 = \\mathbf{[4.42,\\ 13.58]}$。</li>
</ul>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>当 $\\text{AR}(1)$ 过程平稳（$|b_1| \\lt 1$）时，令预测步长 $k \\to \\infty$，请推导出第 $k$ 步点预测 $\\hat{y}_{T+k}$ 的极限与第 $k$ 步预测误差方差 $\\widehat{\\mathrm{Var}}(y_{T+k} - \\hat{y}_{T+k})$ 的极限，并将它们与<strong>随机游走（$b_1 = 1$）</strong>在 $k \\to \\infty$ 时的极限做对比！这说明了什么根本性质？</p>`,
      hint: `先展开 $\\hat{y}_{T+k} = b_0 \\sum_{j=0}^{k-1} b_1^j + b_1^k y_T$，并对几何级数 $\\sum_{t=1}^k (b_1^2)^{t-1}$ 求和。`,
      answer: `<p><strong>1. 点预测极限（均值回复 Mean Reversion）：</strong>反复递推得 $\\hat{y}_{T+k} = b_0\\frac{1 - b_1^k}{1 - b_1} + b_1^k y_T$。当 $|b_1| \\lt 1$ 且 $k \\to \\infty$ 时，$b_1^k \\to 0$，点预测收敛至序列的<strong>长期平稳均值 $\\frac{b_0}{1 - b_1}$</strong>（完全忘掉初始状态 $y_T$）。</p>
<p><strong>2. 预测方差极限：</strong>利用等比数列求和：</p>
<div class="math-display">$$\\lim_{k \\to \\infty} s^2\\sum_{t=1}^k (b_1^2)^{t-1} = \\frac{s^2}{1 - b_1^2}$$</div>
<p>它恰好收敛到平稳过程自身的<strong>无条件总体方差 $\\mathrm{Var}(y_t)$</strong>！即对遥远未来的最优预测退化为无条件均值、不确定性有上界。</p>
<p><strong>对比随机游走（$b_1 = 1$）：</strong>随机游走永不均值回复，点预测一直停留在 $y_T$（或加线性漂移），且预测误差方差 $s^2 \\cdot k \\to \\infty$ <strong>无界发散</strong>。</p>`
    },
    {
      type: '数学推导',
      difficulty: '挑战',
      question: `<p>请严格推导 $\\text{AR}(1)$ 模型 $y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t$ 的 <strong>2 步前瞻预测误差方差公式</strong> $\\mathrm{Var}(y_{T+2} - \\hat{y}_{T+2}) = \\sigma_\\varepsilon^2(1 + \\beta_1^2)$（假定参数 $\\beta_0, \\beta_1$ 已知，只计随机扰动）。</p>`,
      hint: `把真实的 $y_{T+2} = \\beta_0 + \\beta_1(\\beta_0 + \\beta_1 y_T + \\varepsilon_{T+1}) + \\varepsilon_{T+2}$ 展开，减去点预测 $\\hat{y}_{T+2} = \\beta_0 + \\beta_1(\\beta_0 + \\beta_1 y_T)$！`,
      answer: `<p><strong>推导：</strong>将 $y_{T+1} = \\beta_0 + \\beta_1 y_T + \\varepsilon_{T+1}$ 代入 $y_{T+2}$ 的真实生成方程：</p>
<div class="math-display">$$y_{T+2} = \\beta_0 + \\beta_1(\\beta_0 + \\beta_1 y_T + \\varepsilon_{T+1}) + \\varepsilon_{T+2} = (\\beta_0 + \\beta_1\\beta_0 + \\beta_1^2 y_T) + \\beta_1 \\varepsilon_{T+1} + \\varepsilon_{T+2}$$</div>
<p>由于在 $T$ 时刻做出的点预测为 $\\hat{y}_{T+2} = \\beta_0 + \\beta_1\\hat{y}_{T+1} = \\beta_0 + \\beta_1\\beta_0 + \\beta_1^2 y_T$，两者相减得 2 步预测误差：</p>
<div class="math-display">$$y_{T+2} - \\hat{y}_{T+2} = \\varepsilon_{T+2} + \\beta_1 \\varepsilon_{T+1}$$</div>
<p>因 $\\varepsilon_{T+1}$ 与 $\\varepsilon_{T+2}$ 独立同方差 $\\sigma_\\varepsilon^2$，故 $\\mathrm{Var}(y_{T+2} - \\hat{y}_{T+2}) = \\sigma_\\varepsilon^2(1 + \\beta_1^2)$（即来自第 2 期新误差以及第 1 期误差经 $\\beta_1$ 传递的累积）。</p>`
    },
    {
      type: '模型诊断',
      difficulty: '进阶',
      question: `<p>在拟合完一个 $\\text{AR}(1)$ 模型并得到残差序列 $e_t = y_t - (b_0 + b_1 y_{t-1})$（$t = 2, \\dots, T$）之后，下一步应当如何检验该 $\\text{AR}(1)$ 模型是否已经充分提取了序列中的时间依赖性（即模型设定是否足够）？如果发现残差在滞后 1 阶或滞后 2 阶仍存在显著非零自相关，说明什么？</p>`,
      hint: `如果 $\\text{AR}(1)$ 设定正确，残差 $e_t$ 应该近似于真实扰动 $\\varepsilon_t$——也就是应该像什么序列？`,
      answer: `<p><strong>诊断方法：</strong>对残差序列 $e_t$ 计算各阶样本自相关 $r_k(e)$ 并执行<strong>白噪声检验</strong>（检查是否大多满足 $|\\sqrt{T-1}\\,r_k(e)| \\lt 2$）。</p>
<p>如果 $\\text{AR}(1)$ 充分拟合了动态结构，残差 $e_t$ 应当表现为无自相关的白噪声；若残差仍在滞后 $1, 2$ 或季节性滞后（如季度数据的 $k=4$）处呈现显著非零自相关，说明原序列中还存在 $\\text{AR}(1)$ 无法刻画的<strong>高阶自回归（如 $\\text{AR}(2)$）、移动平均（MA）或季节性结构</strong>，需要进一步扩充模型。</p>`
    },
    {
      type: '概念辨析',
      difficulty: '进阶',
      question: `<p>对于估算 $\\text{AR}(1)$ 系数时给出的简化关系 $b_1 \\approx r_1$ 与 $b_0 \\approx \\bar{y}(1 - r_1)$，请思考：为什么这个公式只是"近似"等于直接拿 $y_t$ 对 $y_{t-1}$ 跑 OLS 回归所得的精确斜率与截距？两者在什么条件下几乎完全重合？</p>`,
      hint: `回顾简单 OLS 斜率公式 $\\frac{\\sum_{t=2}^T (y_{t-1}-\\bar{y}_{(-)})(y_t-\\bar{y}_{(+)})}{\\sum_{t=2}^T (y_{t-1}-\\bar{y}_{(-)})^2}$：对比 $r_1$ 的分子分母，多了/少了哪两个边界项？`,
      answer: `<p>精确 OLS 回归只使用 $t = 2, \\dots, T$ 这 $T - 1$ 个配对样本，因此分母中的均值与方差仅对前 $T-1$ 个观测（不含 $y_T$）求和，而因变量均值也不含 $y_1$；相反，$r_1$ 的公式使用全序列 1 到 $T$ 的统一均值 $\\bar{y}$ 以及全部 $T$ 个观测的离差平方和作分母。</p>
<p>当序列长度 $T$ 较大且序列平稳（首尾两期 $y_1, y_T$ 不会显著扭曲整体均值与总平方和）时，这种边界效应微乎其微，$r_1$ 与精确 OLS 斜率非常接近（且基于 $b_0 = \\bar{y}_+ - b_1\\bar{y}_-$ 也近似等于 $\\bar{y}(1 - r_1)$）。</p>`
    },
    {
      type: '模型对比',
      difficulty: '挑战',
      question: `<p>在精算利率或通胀率建模中，一个 $\\beta_1 = 0.99$ 的平稳 $\\text{AR}(1)$ 过程与一个 $\\beta_1 = 1.00$ 的随机游走过程，在仅观察 $T = 60$ 期的历史折线图时，肉眼往往几乎分辨不出区别。但如果用这两个模型分别去做 <strong>未来 20 年（长期）利率情景模拟与风险资本预测区间估计</strong>，两者的结论会有什么天壤之别？</p>`,
      hint: `结合第 19 章与第 20 章关于均值回复（Mean reversion）与长期预测方差有界 vs 无界发散的核心结论！`,
      answer: `<p>长期风险模拟中两者的差异是根本性的：</p>
<ul>
  <li><strong>$\\beta_1 = 0.99$（弱平稳均值回复）：</strong>长期期望最终会缓慢拉回长期均衡利率 $\\frac{\\beta_0}{1 - 0.99}$；更重要的是其预测误差方差受限于有限上界 $\\frac{\\sigma^2}{1 - 0.99^2} \\approx 50.25\\sigma^2$，极端情景不会无限扩散。</li>
  <li><strong>$\\beta_1 = 1.00$（随机游走 / 单位根）：</strong>不存在任何均值回复机制，每一次历史冲击都会永久保留，未来 20 年的预测方差随步数线性无界扩张（可能以较大概率模拟出极度荒谬的超高或负利率极端尾部路径）。</li>
</ul>
<p>因此单位根检验与平稳性判别（$\\beta_1 \\lt 1$ vs $\\beta_1 = 1$）在长期精算风险建模中至关重要。</p>`
    }
  ]
};

