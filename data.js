/* ============================================================
   SOA Exam SRM — Chapter Data
   ============================================================ */

const CHAPTERS = [
  {
    id: 1,
    module: 'foundation',
    title: '统计建模基础',
    subtitle: 'Statistical Modeling Fundamentals',
    sections: [
      {
        heading: '参数分布与非参数分布',
        content: `
<p><strong>Parametric distribution（参数分布）</strong>：假设数据服从特定的分布形式，用有限个参数描述。</p>
<p><strong>Nonparametric distribution（非参数分布）</strong>：不对分布形式做强假设，由数据自身驱动。</p>
`
      },
      {
        heading: 'Flexibility vs Interpretability',
        content: `
<p>模型越灵活，通常越难解释；越简单的模型可解释性越强。这是建模中最基本的权衡之一。</p>
<ul>
  <li>灵活模型（如决策树、神经网络）：能捕捉复杂模式，但难以解释变量如何影响结果</li>
  <li>简单模型（如线性回归）：可解释性强，但可能无法拟合非线性关系</li>
</ul>
`
      },
      {
        heading: 'Bias vs Variance',
        content: `
<p><strong>Bias（偏差）</strong>：模型预测值与真实值之间的系统性偏差。</p>
<p><strong>Variance（方差）</strong>：模型在不同训练集上的波动程度。</p>
<p>线性回归是一种低方差估计量。如果真实数据生成过程是非线性的，则线性回归的偏差较高。</p>
<div class="callout note">
  <strong>偏差-方差权衡：</strong>增加模型复杂度通常会降低偏差但增大方差，反之亦然。最优模型在两者之间取得平衡。
</div>
`
      },
      {
        heading: '可视化方法',
        content: `
<p><strong>Box plot（箱线图）</strong>：展示数据的五数概括（最小值、Q1、中位数、Q3、最大值），用于识别离群值和分布偏态。</p>
<p><strong>Q-Q plot（分位数-分位数图）</strong>：将数据分位数与理论分布分位数对比，判断数据是否服从某分布（如正态分布）。点越接近对角线，拟合越好。</p>
`
      }
    ]
  },

  {
    id: 2,
    module: 'foundation',
    title: '参数估计',
    subtitle: 'Estimating Parameters',
    sections: [
      {
        heading: '2.1 简单线性回归',
        content: `
<p>模型形式：</p>
<div class="math-display">$$y_i = \\beta_0 + \\beta_1 x_i + \\varepsilon_i$$</div>

<h4>线性回归的基本假设</h4>
<ol>
  <li>$X$ 与 $Y$ 之间存在线性关系：$\\mathbb{E}[Y_i \\mid X_i] = \\beta_0 + \\beta_1 X_i$</li>
  <li>误差项 $\\varepsilon_i$ 与 $X$ 独立且相互独立，服从 $\\varepsilon_i \\stackrel{\\text{i.i.d.}}{\\sim} N(0, \\sigma^2)$（注意：$\\varepsilon_i$ 与 $Y_i$ 不独立）</li>
  <li>同方差性（homoscedasticity）：误差项方差 $\\mathrm{Var}(\\varepsilon_i \\mid X_i) = \\sigma^2$ 恒定</li>
</ol>

<div class="callout note">
  <strong>注意：</strong>$\\varepsilon$ 是真实误差项（error），不是残差（residuals）。残差 $e_i = y_i - \\hat{y}_i$ 是 $\\varepsilon_i$ 的样本估计。
</div>

<p>模型本身可视为一种条件分布 $Y \\mid X \\sim N(\\beta_0 + \\beta_1 X, \\sigma^2)$，其中 $\\hat{y}$ 是条件期望 $E[Y|X]$ 的估计值。</p>
`
      },
      {
        heading: '最小二乘估计',
        content: `
<p>最小二乘估计公式：</p>
<div class="math-highlight">
$$\\hat{\\beta}_1 = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2}$$
</div>
<div class="math-display">$$\\hat{\\beta}_0 = \\bar{y}-\\hat{\\beta}_1\\bar{x}$$</div>

<p><strong>样本协方差（Sample Covariance）：</strong></p>
<div class="math-display">$$cv_{xy} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{n - 1} = \\frac{\\sum x_i y_i - n\\bar{x}\\bar{y}}{n - 1}$$</div>

<p><strong>样本方差（Sample Variance）：</strong></p>
<div class="math-display">$$s^2_x = \\frac{\\sum (x_i - \\bar{x})^2}{n-1} = \\frac{\\sum x_i^2-n\\bar{x}^2}{n-1}$$</div>

<p><strong>样本相关系数（Sample Correlation）：</strong></p>
<div class="math-display">$$r_{xy} = \\frac{cv_{xy}}{s_x s_y}$$</div>

<p>由此可得：</p>
<div class="math-display">
  $$\\hat{\\beta}_1 = \\frac{\\sum x_iy_i -n\\bar{x}\\bar{y}}{\\sum x_i^2-n\\bar{x}^2} = \\frac{cv_{xy}}{s_x^2}$$
</div>
<div class="math-display">
  $$\\hat{\\beta}_1 = \\frac{r_{xy}s_xs_y}{s_x^2} = r_{xy}\\frac{s_y}{s_x}$$
</div>

<ul>
  <li>$\\hat{\\beta}_1$ 与 x 和 y 的相关系数成正比</li>
  <li>$\\hat{\\beta}_0$ 是截距项</li>
</ul>
`
      },
      {
        heading: '2.2 多元线性回归',
        content: `
<p>多元线性回归模型：</p>
<div class="math-display">
  $$y_i = \\beta_0 + \\beta_1 x_{i1} + \\beta_2 x_{i2} + \\dots + \\beta_k x_{ik} + \\varepsilon_i$$
</div>

<p><strong>矩阵形式：</strong></p>
<div class="math-display">
  $$\\boldsymbol{\\beta} = \\begin{pmatrix} \\beta_0 \\\\ \\beta_1 \\\\ \\vdots \\\\ \\beta_k \\end{pmatrix},\\quad \\boldsymbol{y} = \\begin{pmatrix} y_1 \\\\ y_2 \\\\ \\vdots \\\\ y_n \\end{pmatrix},\\quad \\boldsymbol{X} = \\begin{pmatrix} 1 & x_{11} & \\cdots & x_{1k} \\\\ 1 & x_{21} & \\cdots & x_{2k} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ 1 & x_{n1} & \\cdots & x_{nk} \\end{pmatrix}$$
</div>

<p>模型可写为 $\\boldsymbol{y} = \\boldsymbol{X\\beta} + \\boldsymbol{\\varepsilon}$，最小二乘解为：</p>
<div class="math-highlight">
  $$\\hat{\\boldsymbol{\\beta}} = (\\boldsymbol{X}'\\boldsymbol{X})^{-1}\\boldsymbol{X}'\\boldsymbol{y}$$
</div>

<p><strong>残差之和必为0</strong>（当模型包含截距项时）：</p>
<div class="math-display">
  $$\\sum_{i=1}^{n} e_i = \\sum(y_i-\\hat{y}_i) = 0$$
</div>
`
      }
    ]
  },

  {
    id: 3,
    module: 'inference',
    title: '标准误、R²、t统计量',
    subtitle: 'Standard Error, R², t-statistic',
    sections: [
      {
        heading: '3.1 回归的残差标准误',
        content: `
<p><strong>平方和分解：</strong></p>
<div class="math-display">
  $$y_i-\\bar{y} = (y_i- \\hat{y}_i) + (\\hat{y}_i-\\bar{y})$$
</div>
<div class="math-display">
  $$\\sum_{i=1}^{n} (y_i-\\bar{y})^2 = \\sum (y_i- \\hat{y}_i)^2 + \\sum (\\hat{y}_i-\\bar{y})^2$$
</div>

<ul>
  <li><strong>Total sum of squares (SST)</strong>：$\\sum_{i=1}^{n} (y_i-\\bar{y})^2$</li>
  <li><strong>Error sum of squares (SSE)</strong>：$\\sum_{i=1}^n (y_i-\\hat{y}_i)^2$，Actual - Predict</li>
  <li><strong>Regression sum of squares (SSR)</strong>：$\\sum_{i=1}^n (\\hat{y}_i-\\bar{y})^2$，Predict - Mean</li>
</ul>

<p><strong>残差标准误（Residuals Standard Error）：</strong></p>
<div class="math-highlight">
  $$s = RSE = \\sqrt{MSE} = \\sqrt{\\frac{Error\\ SS}{n-k-1}}$$
</div>

<div class="callout warn">
  <strong>重要：</strong>RSE 是误差项 $\\varepsilon$ 的标准差 $\\sigma$ 的估计量（即给定X时Y的条件标准差），<em>不是</em>Y的边际标准差。
</div>

<p><strong>ANOVA表：</strong></p>
<table>
  <thead>
    <tr><th>Source</th><th>Sum of Squares</th><th>d.f.</th><th>Mean Square</th></tr>
  </thead>
  <tbody>
    <tr><td>Regression</td><td>Regression SS</td><td>k</td><td>Regression SS / k</td></tr>
    <tr><td>Error</td><td>Error SS</td><td>n-k-1</td><td>Error SS / (n-k-1)</td></tr>
    <tr><td>Total</td><td>Total SS</td><td>n-1</td><td>Total SS / (n-1)</td></tr>
  </tbody>
</table>
<p>其中 k 是自变量个数（不含截距）。</p>
`
      },
      {
        heading: '3.2 R²：决定系数',
        content: `
<div class="math-highlight">
  $$R^2 = \\frac{Regression\\ SS}{Total\\ SS} = 1-\\frac{Error\\ SS}{Total\\ SS}$$
</div>

<p>R² 衡量回归模型解释了多少偏离均值的变异，是拟合优度的度量。</p>
<ul>
  <li>仅在简单线性回归中 $R^2 = \\rho^2$（即 $r_{xy}^2$）</li>
  <li>$r_{xy}$ 的符号与 $\\hat{\\beta}_1$ 相同</li>
</ul>

<div class="math-display">
  $$R^{2} = \\frac{\\left(\\sum (x_{i}-\\bar{x})(y_{i}-\\bar{y})\\right)^{2}}{\\sum (x_{i}-\\bar{x})^{2}\\sum (y_{i}-\\bar{y})^{2}}$$
</div>
`
      },
      {
        heading: '3.3 t统计量',
        content: `
<p><strong>协方差矩阵：</strong></p>
<div class="math-display">
  $$Var(\\hat{\\beta}) = \\sigma^2 (\\mathbf{X}'\\mathbf{X})^{-1}$$
</div>
<p>其中 σ² 由 RSE 或 MSE 替代。</p>

<p>对于简单线性回归：</p>
<div class="math-display">
  $$(X'X)^{-1} = \\begin{pmatrix} \\frac{1}{n}+\\frac{\\bar{x}^2}{\\sum (x_i-\\bar{x})^2} & \\frac{-\\bar{x}}{\\sum (x_i-\\bar{x})^2} \\\\ \\frac{-\\bar{x}}{\\sum (x_i-\\bar{x})^2} & \\frac{1}{\\sum (x_i-\\bar{x})^2} \\end{pmatrix}$$
</div>

<div class="math-display">
  $$\\widehat{Var}\\begin{pmatrix} \\hat{\\beta}_0 \\\\ \\hat{\\beta}_1 \\end{pmatrix} = s^2 (X'X)^{-1}$$
</div>

<p>其中：</p>
<div class="math-display">
  $$s_{\\hat{\\beta}_0}^2 = s^2\\left( \\frac{1}{n} + \\frac{\\bar{x}^2}{\\sum (x_i - \\bar{x})^2} \\right)$$
</div>
<div class="math-display">
  $$s_{\\hat{\\beta}_1}^2 = s^2\\left( \\frac{1}{\\sum (x_i - \\bar{x})^2} \\right)=\\left(\\frac{s}{s_x \\sqrt{n-1}}\\right)^2$$
</div>

<p><strong>t检验：</strong>$H_0: \\beta_j = c,\\quad H_1: \\beta_j \\neq c$（通常检验 $c=0$）</p>
<div class="math-highlight">
  $$t_{n-k-1} =\\frac{\\hat{\\beta}_j-c}{s_{\\hat{\\beta}_j}}$$
</div>
<p>其中 $c$ 为假设值（通常取 $0$）。</p>
`
      },
      {
        heading: '3.4 偏相关系数',
        content: `
<p>偏相关衡量在控制其他变量后，$y$ 与 $x_j$ 之间的相关性：</p>
<div class="math-display">
  $$r\\left(y, x_j \\mid x_1, \\dots, x_{j-1}, x_{j+1}, \\dots, x_k\\right) = \\frac{t(\\hat{\\beta}_j)}{\\sqrt{t(\\hat{\\beta}_j)^2 + n - (k + 1)}}$$
</div>
`
      }
    ]
  },

  {
    id: 4,
    module: 'inference',
    title: 'F检验',
    subtitle: 'F-test',
    sections: [
      {
        heading: '整体显著性F检验',
        content: `
<div class="math-highlight">
  $$F_{k,n-k-1} = \\frac{\\text{Regression SS}/k}{\\text{Error SS}/(n - k - 1)}$$
</div>
<p>$H_0:\\beta_1=\\beta_2=\\dots=\\beta_k=0$</p>

<p>用R²表示：</p>
<div class="math-display">
  $$F_{k,n-k-1} = \\frac{n-k-1}{k} \\cdot \\frac{R^2}{1-R^2}$$
</div>

<p><strong>ANOVA表（含F列）：</strong></p>
<table>
  <thead>
    <tr><th>Source</th><th>SS</th><th>d.f.</th><th>MS</th><th>F</th></tr>
  </thead>
  <tbody>
    <tr><td>Regression</td><td>Regression SS</td><td>k</td><td>Reg SS/k</td><td>$F_{k,n-k-1}$</td></tr>
    <tr><td>Error</td><td>Error SS</td><td>n-k-1</td><td>Error SS/(n-k-1)</td><td></td></tr>
    <tr><td>Total</td><td>Total SS</td><td>n-1</td><td></td><td></td></tr>
  </tbody>
</table>

<p>当 k=1 时，$F_{1,n-k-1} = t_{n-k-1}^2$。</p>
`
      },
      {
        heading: '嵌套模型比较',
        content: `
<p>Full vs Restricted 模型比较：</p>
<ul>
  <li>Full model (unrestricted)：系数总数 = k+1（含截距）</li>
  <li>Restricted model：系数总数 = k+1-q</li>
</ul>

<div class="math-highlight">
  $$F_{q,\\ n-k-1} = \\frac{(SSE_R - SSE_F)/q}{SSE_F/(n-k-1)} = \\frac{(R_F^2-R_R^2)/q}{(1-R_F^2)/(n-k-1)}$$
</div>

<p>当 q=1 时，F = t²，即对单个变量的t检验。</p>
`
      }
    ]
  },

  {
    id: 5,
    module: 'diagnosis',
    title: '模型验证',
    subtitle: 'Validation',
    sections: [
      {
        heading: '5.1 验证模型假设',
        content: `
<p>$\\hat{y}$ 通过 Hat 矩阵由 y 变换得到：</p>
<div class="math-display">
  $$H = X(X'X)^{-1}X'$$
</div>
<div class="math-display">
  $$\\hat{y} = Hy$$
</div>
<p>H（n×n矩阵）称为 Hat 矩阵（帽子矩阵）。</p>

<p>令 $M=I-H$：</p>
<div class="math-display">
  $$\\hat{\\varepsilon}=y-\\hat{y}=y-Hy=(I-H)y=My$$
</div>

<p><strong>H的幂等性：</strong></p>
<div class="math-display">
  $$H^2 = X(X'X)^{-1}(X'X)(X'X)^{-1}X' = X(X'X)^{-1}X' = H$$
</div>
<p>因此 $M^2 = I-2H+H = M$。</p>

<p><strong>残差的协方差矩阵：</strong></p>
<div class="math-display">
  $$Var(\\hat{\\varepsilon}) = M^2 Var(\\varepsilon) = M\\sigma^2$$
</div>
<div class="math-display">
  $$\\widehat{Var}(\\hat{\\varepsilon}_i) = (1 - h_{ii}) s^2$$
</div>
<div class="math-display">
  $$s_{\\hat{\\varepsilon}_i} = s \\sqrt{1-h_{ii}}$$
</div>

<p>其中 $h_{ii}$ 是 H 的第 i 个对角元，也称为第 i 个观测的<strong>杠杆值（leverage）</strong>。由于 $\\hat{y}=Hy$，$h_{ii}$ 可视为 $y_i \\to \\hat{y}_i$ 的权重系数。</p>

<p><strong>标准化残差（Standardized residual）：</strong></p>
<div class="math-display">
  $$r_i = \\frac{\\hat{\\varepsilon}_i}{s\\sqrt{1-h_{ii}}}$$
</div>

<p><strong>学生化残差（Studentized residual）：</strong></p>
<div class="math-display">
  $$r_i^{*} = \\frac{\\hat{\\varepsilon}_i}{s_{(i)}\\sqrt{1-h_{ii}}}$$
</div>
<p>其中 $s_{(i)}$ 是剔除第 $i$ 个观测后的 RSE（基于 $n-1$ 个观测、$k+1$ 个参数）。在正态线性模型假设下，该残差精确服从 $t_{n-k-2}$ 分布；若 $|r_i^*|$ 过大，则提示第 $i$ 个观测可能是离群值。</p>
`
      },
      {
        heading: '5.2 离群值与影响点',
        content: `
<ul>
  <li><strong>Outliers（离群值）</strong>：标准化残差大的点。处理方法：删除/替换/非线性变换。</li>
  <li><strong>Leverage（杠杆值）</strong>：$h_{ii}$
    <ul>
      <li>所有 $h_{ii}$ 之和 = k+1（即 $tr(H)=k+1$）</li>
      <li>平均杠杆值 = $\\frac{k+1}{n}$，若超过平均值的2-3倍则影响过大</li>
      <li>杠杆值范围：$\\frac{1}{n} \\le h_{ii} \\le 1$</li>
      <li>简单回归中：$h_{ii} = \\frac{1}{n} + \\frac{(x_i - \\bar{x})^2}{\\sum_{j=1}^n (x_j - \\bar{x})^2}$</li>
    </ul>
  </li>
</ul>

<p><strong>Cook's distance（库克距离）：</strong></p>
<div class="math-highlight">
  $$D_i = \\frac{\\sum_{j=1}^n (\\hat{y}_j - \\hat{y}_{j(i)})^2}{(k+1)s^2} = r_i^2 \\frac{h_{ii}}{(k+1)(1-h_{ii})}$$
</div>
<p>衡量剔除第 i 个观测后所有拟合值的变化。可与 $F_{k+1,n-k-1}$ 分布比较来判断影响程度。</p>
`
      },
      {
        heading: '5.3 自变量共线性与VIF',
        content: `
<p>两个变量若存在近似线性关系（一个近似为另一个的倍数），则存在共线性，会导致标准误增大、t检验p值偏高。我们需要自变量尽量独立。</p>

<p><strong>方差膨胀因子（Variance Inflation Factor）：</strong></p>
<p>令 $R_j^2$ 为将 $x_j$ 对其余所有自变量回归得到的决定系数：</p>
<div class="math-highlight">
  $$VIF_j = (1 - R_j^2)^{-1}$$
</div>

<ul>
  <li>$VIF_j \\ge 1$（因为 $R_j^2 \\ge 0$）</li>
  <li>VIF 越大，$x_j$ 的共线性越严重</li>
  <li>VIF > 10 表明严重共线性</li>
</ul>

<p>系数标准误与VIF的关系：</p>
<div class="math-display">
  $$s_{\\hat{\\beta}_j} = s \\frac{\\sqrt{VIF_j}}{s_{x_j}\\sqrt{n-1}}$$
</div>

<p>VIF越高，系数估计的标准误越大。高杠杆点可能诱发或掩盖共线性。引入与现有变量正交的新变量有助于缓解共线性，但正交变量通常较难解释。</p>
`
      }
    ]
  },

  {
    id: 6,
    module: 'diagnosis',
    title: '重抽样方法',
    subtitle: 'Resampling Methods',
    sections: [
      {
        heading: '概述',
        content: `
<p>MSE（均方误差）用于检测任何模型的过拟合，不限于线性回归。</p>
`
      },
      {
        heading: '6.1 验证集方法',
        content: `
<p>将数据分为训练集和测试集：n₁个训练，n₂=n-n₁个测试。</p>
<div class="math-display">
  $$MSE = \\frac{1}{n_2}\\sum_{i=n_1+1}^{n_1+n_2} (y_i - \\hat{y}_i)^2$$
</div>
<div class="math-display">
  $$SSPE = \\sum_{i=n_1+1}^{n_1+n_2} (y_i - \\hat{y}_i)^2$$
</div>

<p>选择 MSE 或 SSPE 最低的模型。</p>

<h4>问题</h4>
<ol>
  <li>MSE 因随机划分而波动大</li>
  <li>训练集减小导致方差增大，通常高估真实MSE</li>
</ol>
`
      },
      {
        heading: '6.2 交叉验证',
        content: `
<p><strong>Leave One Out Cross-Validation (LOOCV)：</strong></p>
<div class="math-display">
  $$CV_{(n)} = \\frac{1}{n}\\sum_{i=1}^{n}MSE_i$$
</div>

<p>对于OLS线性回归，无需多次拟合，有解析公式：</p>
<div class="math-highlight">
  $$CV_{(n)} = \\frac{1}{n}\\sum_{i=1}^{n}\\left(\\frac{e_i}{1-h_{ii}}\\right)^2$$
</div>

<p><strong>PRESS统计量（预测残差平方和）：</strong></p>
<div class="math-display">
  $$PRESS = \\sum_{i=1}^{n} (y_i - \\hat{y}_{(i)})^2 = \\sum_{i=1}^{n} \\left( \\frac{e_i}{1-h_{ii}} \\right)^2$$
</div>

<p><strong>k-fold Cross-Validation：</strong></p>
<div class="math-display">
  $$CV_{(k)} = \\frac{1}{k}\\sum_{i=1}^{k}MSE_i$$
</div>
<p>当 k=n 时即为 LOOCV。</p>

<table>
  <thead>
    <tr><th>方法</th><th>优点</th><th>缺点</th></tr>
  </thead>
  <tbody>
    <tr><td>LOOCV</td><td>对OLS计算高效，偏差最小</td><td>计算量大（非OLS时），方差较大</td></tr>
    <tr><td>k-fold CV</td><td>计算量小，方差较小（常用 k=5 或 10）</td><td>偏差相对 LOOCV 略大</td></tr>
  </tbody>
</table>

<p>↑ k ⇒ Bias ↓，Variance ↑</p>
`
      }
    ]
  },

  {
    id: 7,
    module: 'selection',
    title: '线性回归：子集选择',
    subtitle: 'Linear Regression: Subset Selection',
    sections: [
      {
        heading: '说明',
        content: `
<div class="callout note">
  本章中 RSS 指残差平方和（SSE），不是回归平方和（SSR）。
</div>
`
      },
      {
        heading: '7.1 子集选择',
        content: `
<ul>
  <li><strong>Forward stepwise（向前逐步法）</strong>：从k=0开始，每次加入使RSS减少最多的变量，逐步增加。</li>
  <li><strong>Backward stepwise（向后逐步法）</strong>：从全模型开始，每次剔除使RSS增加最少的变量，逐步减少。</li>
</ul>

<h4>两种方法的问题</h4>
<ol>
  <li>Data snooping（数据窥探）：可能找到看似好但实际虚假的模型</li>
  <li>忽略了所有模型都不正确的可能性</li>
  <li>可能遗漏更好的模型（如含交互项的模型）</li>
  <li>模型真实显著性水平高于用作增减准则的t检验显著性水平</li>
  <li>未考虑变量的联合效应</li>
</ol>
`
      },
      {
        heading: '7.2 选择最优模型',
        content: `
<p>设全模型有 $k$ 个预测变量，子集有 $d \\lt k$ 个预测变量，含截距的参数个数记为 $p = d + 1$。令 $s^2$ 为全模型（$k$ 个预测变量）回归的残差方差：</p>
<div class="math-display">
  $$s^{2}=\\frac{\\sum_{i=1}^{n}\\hat{\\varepsilon}_{i}^{2}}{n-k-1}$$
</div>
<p>$RSS_d$ 为该 $d$ 个预测变量子集回归的残差平方和。</p>

<h4>Mallows' $C_p$</h4>
<div class="math-display">
  $$C_{p}=\\frac{RSS_{d}}{s^{2}}-n+2p$$
</div>
<p>其中 $p = d + 1$ 为含截距的参数个数（在 ISLR 教材中亦常用线性等价形式 $C_p^{\\text{ISLR}} = \\frac{1}{n}(RSS_d + 2d\\,s^2)$，两者对模型排序完全一致）。</p>

<h4>AIC 和 BIC</h4>
<p>对于正态线性模型（忽略与参数无关的常数项）：</p>
<div class="math-display">
  $$AIC = n\\ln(RSS_d/n) + 2p$$
</div>
<p>完整形式（基于最大对数似然 $\\ln L$）：$AIC = -2\\ln L + 2p = n\\ln(2\\pi) + n\\ln(RSS_d/n) + n + 2p$</p>

<div class="math-highlight">
  $$BIC = -2\\ln L + p\\ln n$$
</div>
<p>其中 $L$ 为似然函数极大值，对全模型 $p = k + 1$（若计入方差参数 $\\sigma^2$ 则各模型同加 1，模型间差值不变）。</p>

<p>当残差方差固定用全模型 $s^2$ 估计时（ISLR 形式，与上式相差常数与比例因子）：</p>
<div class="math-display">
  $$AIC_{\\text{ISLR}} = \\frac{1}{n s^{2}}(RSS_{d} + 2d\\, s^{2})$$
</div>
<div class="math-display">
  $$BIC_{\\text{ISLR}} = \\frac{1}{n s^{2}}(RSS_{d} + (\\ln n)\\,d\\, s^{2})$$
</div>

<p>BIC 比 AIC 更严格，惩罚更重（当 $n \\ge 8$ 时 $\\ln n \\gt 2$）。</p>

<h4>Adjusted R²（调整R²）</h4>
<div class="math-display">
  $$\\text{Adjusted } R^{2} = 1 - \\frac{RSS_{d}/(n-d-1)}{TSS/(n-1)} = 1 - (1-R^{2})\\frac{n-1}{n-d-1} = 1 - (1-R^{2})\\frac{n-1}{n-p}$$
</div>

<div class="callout key">
  <strong>准则方向：</strong>$C_p$、AIC、BIC <u>越小越好</u>；Adjusted $R^2$ <u>越大越好</u>。
</div>
`
      }
    ]
  },

  {
    id: 8,
    module: 'selection',
    title: '收缩与降维',
    subtitle: 'Shrinkage and Dimension Reduction',
    sections: [
      {
        heading: '8.1 收缩方法',
        content: `
<p>通过对系数施加惩罚函数来收缩系数，权衡偏差与方差。</p>
`
      },
      {
        heading: '8.1.1 岭回归（Ridge Regression）',
        content: `
<p>对除截距外所有系数施加L2惩罚：</p>
<div class="math-highlight">
  $$\\sum_{i=1}^{n}\\left(y_{i}-\\beta_{0}-\\sum_{j=1}^{k}\\beta_{j}x_{ij}\\right)^{2}+\\lambda\\sum_{j=1}^{k}\\beta_{j}^{2}$$
</div>

<p>λ为超参数，越大惩罚越强。偏差增大但方差减小。</p>
<p>约束形式：最小化SSE，约束 $\\sum_{j=1}^{k}\\beta_{j}^{2}\\leq s$（s为budget parameter）。</p>

<ul>
  <li>岭回归收缩系数但不会将其设为0</li>
  <li>预测变量的量纲影响解，<strong>必须标准化所有预测变量</strong>：</li>
</ul>
<div class="math-display">
  $$\\tilde{x}_{ij} = \\frac{x_{ij}}{\\sqrt{\\frac{1}{n}\\sum_{i=1}^n (x_{ij}-\\bar{x}_j)^2}}$$
</div>

<p>简单线性回归岭回归解：</p>
<div class="math-display">
  $$\\hat{\\beta}_1 = \\frac{n \\sum x_i y_i - \\sum x_i \\sum y_i}{n (\\sum x_i^2 + \\lambda) - (\\sum x_i)^2}$$
</div>
`
      },
      {
        heading: '8.1.2 Lasso回归',
        content: `
<p>对除截距外所有系数施加L1惩罚：</p>
<div class="math-highlight">
  $$\\sum_{i=1}^{n} \\left(y_i - \\beta_0 - \\sum_{j=1}^{k} \\beta_j x_{ij}\\right)^2 + \\lambda \\sum_{j=1}^{k} |\\beta_j|$$
</div>

<p>λ越大惩罚越强，偏差增大方差减小。</p>
<p>约束形式：$\\sum_{j=1}^{k} |\\beta_j| \\leq s$。</p>

<div class="callout key">
  <strong>特点：</strong>Lasso可将系数收缩至恰好为0，即具有特征选择功能。
</div>

<p>简单线性回归 Lasso 解（软阈值形式）：</p>
<div class="math-display">
  $$\\hat{\\beta}_1 = \\begin{cases} \\dfrac{n(\\sum x_i y_i - 0.5\\lambda) - \\sum x_i \\sum y_i}{n \\sum x_i^2 - (\\sum x_i)^2}, & \\sum (x_i-\\bar{x})(y_i-\\bar{y}) \\gt 0.5\\lambda \\\\[8pt] 0, & \\left|\\sum (x_i-\\bar{x})(y_i-\\bar{y})\\right| \\le 0.5\\lambda \\\\[8pt] \\dfrac{n(\\sum x_i y_i + 0.5\\lambda) - \\sum x_i \\sum y_i}{n \\sum x_i^2 - (\\sum x_i)^2}, & \\sum (x_i-\\bar{x})(y_i-\\bar{y}) \\lt -0.5\\lambda \\end{cases}$$
</div>

<h4>贝叶斯解释</h4>
<ul>
  <li>若系数服从正态先验 → 对应Ridge</li>
  <li>若系数服从双指数（拉普拉斯）先验 → 对应Lasso</li>
</ul>
`
      },
      {
        heading: '8.2 降维方法',
        content: `
<p>不是删除数据，而是将原始变量线性组合为新变量。</p>

<table>
  <thead>
    <tr><th>方法</th><th>类型</th><th>特点</th></tr>
  </thead>
  <tbody>
    <tr><td>Principal Components Regression (PCR)</td><td>无监督</td><td>选取使变量不相关且最大化方差的线性组合</td></tr>
    <tr><td>Partial Least Squares (PLS)</td><td>有监督</td><td>系数来自Y对X的回归或残差回归</td></tr>
  </tbody>
</table>

<h4>主成分回归（PCR）</h4>
<p>无监督方法，主成分是原始变量的线性组合，最大化方差且互不相关。</p>

<h4>偏最小二乘（PLS）</h4>
<p>有监督方法。$Z_1 = \\sum \\phi_{j1}X_j$，其中 $\\phi_{j1}$ 等于Y对$X_j$回归的系数。然后将每个变量对$Z_1$回归，用残差对$X_j$回归得到$\\phi_{j2}$，重复此过程。最终用$Z_j$作为预测变量回归Y。</p>
`
      },
      {
        heading: '8.3 维度灾难',
        content: `
<p>当k很大（尤其接近或超过n）时，模型容易过拟合。</p>
`
      }
    ]
  },

  {
    id: 9,
    module: 'prediction',
    title: '线性回归：预测',
    subtitle: 'Linear Regression: Predictions',
    sections: [
      {
        heading: '预测区间与置信区间',
        content: `
<p>模型给出的是预测的期望值，需要提供置信区间和预测区间。</p>

<h4>两个误差来源</h4>
<ol>
  <li>模型参数是真实参数的估计（参数不确定性）</li>
  <li>模型本身包含不可约误差（随机误差）</li>
</ol>

<ul>
  <li><strong>Confidence interval（置信区间）</strong>：仅考虑第一个误差来源，针对的是均值响应 E[Y|X=x*]</li>
  <li><strong>Prediction interval（预测区间）</strong>：同时考虑两个误差来源，针对的是单个未来观测 $Y_{\\text{new}}$</li>
</ul>
`
      },
      {
        heading: '简单线性回归区间公式',
        content: `
<p><strong>置信区间：</strong></p>
<div class="math-display">
  $$CI:\\quad \\hat{y}^* \\pm t_{1-\\alpha/2,\\ n-k-1}\\, s \\sqrt{\\frac{1}{n}+\\frac{(x^*-\\bar{x})^2}{\\sum(x_i-\\bar{x})^2}}$$
</div>

<p><strong>预测区间：</strong></p>
<div class="math-highlight">
  $$PI:\\quad \\hat{y}^* \\pm t_{1-\\alpha/2,\\ n-k-1}\\, s \\sqrt{1+\\frac{1}{n}+\\frac{(x^*-\\bar{x})^2}{\\sum(x_i-\\bar{x})^2}}$$
</div>

<p>简单线性回归中 $k=1$，两者自由度均为 $n-2$（一般多元回归为 $n-k-1$）。预测区间总是比置信区间宽。</p>
`
      }
    ]
  },

  {
    id: 10,
    module: 'prediction',
    title: '回归结果解读',
    subtitle: 'Interpreting Regression Results',
    sections: [
      {
        heading: '10.1 统计显著性',
        content: `
<p>统计显著性不等于实际显著性（practical significance）。大样本下微小效应也可能显著。</p>
`
      },
      {
        heading: '10.2 回归模型的用途',
        content: `
<ul>
  <li>基准分析（benchmarking）：考虑所有因素后检验观测的合理性</li>
  <li>预测：应提供预测区间</li>
</ul>
`
      },
      {
        heading: '10.3 变量选择',
        content: `
<ul>
  <li>简单模型更易解释</li>
  <li>简单模型在样本外预测中可能表现更好</li>
  <li>无关变量可能引入共线性</li>
  <li>变量少的模型称为简约模型（Parsimonious models）</li>
</ul>
`
      },
      {
        heading: '10.4 数据收集',
        content: `
<p>缺失数据处理：</p>
<ol>
  <li>删除该观测</li>
  <li>删除该变量（但导致数据损失）</li>
  <li>用算法插补缺失值（但变异性低于真实数据）</li>
</ol>
`
      }
    ]
  },

  {
    id: 11,
    module: 'glm',
    title: 'GLM：基础',
    subtitle: 'GLM: Basics',
    sections: [
      {
        heading: '概述',
        content: `
<p>线性回归中，$\\eta_i=\\sum_{j=0}^k \\beta_j x_{ij}$ 是系统成分，且 $\\mu=E[Y]=\\eta$。</p>
<p>GLM中，线性预测子连接的是均值 $\\mathbb{E}[Y]$ 的函数 $g(\\mathbb{E}[Y])$（而非均值 $\\mathbb{E}[Y]$ 本身），且 $Y$ 可服从线性指数族中的任意分布。函数 $g()$ 称为连接函数（link function）：</p>
<div class="math-highlight">
  $$g(\\mathbb{E}[Y]) = \\sum_{j=0}^{k} \\beta_j X_j$$
</div>
`
      },
      {
        heading: '11.1 线性指数族',
        content: `
<p><strong>成员：</strong>Binomial, Normal, Poisson, Exponential, Gamma, Inverse Gaussian, Negative binomial</p>

<p>概率密度/质量函数统一形式：</p>
<div class="math-display">
  $$f(y;\\theta,\\phi)=\\exp\\left(\\frac{y\\theta-b(\\theta)}{\\phi}+S(y,\\phi)\\right)$$
</div>

<ul>
  <li>θ：感兴趣参数（canonical parameter）</li>
  <li>φ：尺度参数（scale parameter）</li>
  <li>b()：决定具体分布</li>
  <li>S()：确保PMF/PDF求和/积分为1</li>
</ul>

<h4>均值与方差</h4>
<div class="math-display">
  $$\\mathbb{E}[Y] = b'(\\theta),\\quad \\mathrm{Var}(Y) = \\phi\\,b''(\\theta)$$
</div>

<table>
  <thead>
    <tr><th>分布</th><th>方差作为均值μ的函数 b''(θ)</th></tr>
  </thead>
  <tbody>
    <tr><td>Binomial（Bernoulli, $m=1$）</td><td>$\\mu(1-\\mu)$</td></tr>
    <tr><td>Poisson</td><td>μ</td></tr>
    <tr><td>Normal</td><td>1</td></tr>
    <tr><td>Gamma</td><td>μ²</td></tr>
    <tr><td>Inverse Gaussian</td><td>μ³</td></tr>
  </tbody>
</table>
`
      },
      {
        heading: '11.2 连接函数',
        content: `
<p>$\\eta = g(\\mu)$，η为线性预测子（linear predictor）。g()的反函数称为均值函数（mean function）：$\\mu=g^{-1}(\\eta)$，且 $b'(\\theta) = g^{-1}(\\eta)$。</p>

<p>若 $\\eta=\\theta$，则该连接称为<strong>标准连接（canonical link）</strong>。通常选择标准连接，具有良好数学性质（存在充分统计量，且含截距时满足 $\\sum y_i = \\sum \\hat{\\mu}_i$）。</p>

<table>
  <thead>
    <tr><th>分布</th><th>$b'(\\theta)$</th><th>标准连接 $g(\\mu)$</th></tr>
  </thead>
  <tbody>
    <tr><td>Binomial（Bernoulli, $m=1$）</td><td>$\\dfrac{e^\\theta}{1+e^\\theta}$</td><td>$\\ln\\dfrac{\\mu}{1-\\mu}$</td></tr>
    <tr><td>Poisson</td><td>$e^\\theta$</td><td>$\\ln \\mu$</td></tr>
    <tr><td>Normal</td><td>$\\theta$</td><td>$\\mu$</td></tr>
    <tr><td>Gamma</td><td>$-1/\\theta$</td><td>$-1/\\mu$</td></tr>
    <tr><td>Inverse Gaussian</td><td>$(-2\\theta)^{-1/2}$</td><td>$-1/(2\\mu^2)$</td></tr>
  </tbody>
</table>
`
      },
      {
        heading: '11.3 估计',
        content: `
<ul>
  <li><strong>Score（得分函数）</strong>：对数似然对θ的导数</li>
  <li><strong>Information matrix（信息矩阵）</strong>：score的协方差矩阵</li>
  <li>信息矩阵的逆：MLE的渐近协方差矩阵</li>
</ul>
`
      },
      {
        heading: '11.4 过度离散',
        content: `
<p>有时数据方差大于模型指示的方差：</p>
<div class="math-display">
  $$\\mathrm{Var}(y_i)=\\sigma^2 \\phi\\, b''(\\theta_i)$$
</div>

<p>过度离散参数 $\\sigma^2$ 的估计：</p>
<div class="math-display">
  $$\\hat{\\sigma}^2=\\frac{1}{N-p}\\sum_{i=1}^N \\frac{(y_i-\\hat{\\mu}_i)^2}{\\widehat{\\mathrm{Var}}_0(y_i)}$$
</div>
<p>即 Pearson 卡方统计量除以自由度，其中 $\\widehat{\\mathrm{Var}}_0(y_i) = \\phi\\,b''(\\hat{\\theta}_i)$ 为名义模型下的拟合方差，$N$ 为独立观测（或单元格）数，$p$ 为估计参数数（通常 $p=k+1$）。</p>
`
      }
    ]
  },

  {
    id: 12,
    module: 'glm',
    title: 'GLM：分类响应变量',
    subtitle: 'GLM: Categorical Response',
    sections: [
      {
        heading: '概述',
        content: `
<p>不能直接对二元（0-1）响应变量使用线性模型。线性概率模型的三大缺点：</p>
<ol>
  <li>拟合值可能超出[0,1]范围</li>
  <li>异方差性</li>
  <li>残差分析无意义</li>
</ol>
<p>因此需要logistic和probit回归。</p>
`
      },
      {
        heading: '12.1 二项响应',
        content: `
<p>最常用的连接：</p>
<div class="math-display">
  $$\\eta = g(\\pi) = \\ln \\frac{\\pi}{1-\\pi}$$
</div>
<p>g()称为logit函数，使用此连接即logistic回归。</p>

<p>π的估计（均值）：</p>
<div class="math-display">
  $$\\pi(\\eta)=\\frac{e^\\eta}{1+e^\\eta}$$
</div>

<div class="callout key">
  <strong>概念澄清：</strong>
  <ul>
    <li>π 是概率（probability）</li>
    <li>π/(1-π) 称为 odds（优势/比值）</li>
    <li>两个odds的比值才称为 odds ratio（优势比）</li>
  </ul>
</div>

<table>
  <thead>
    <tr><th>连接</th><th>η=g(π)</th><th>反函数 π=g⁻¹(η)</th></tr>
  </thead>
  <tbody>
    <tr><td>Logit</td><td>η=ln[π/(1-π)]</td><td>π=e^η/(1+e^η)</td></tr>
    <tr><td>Probit</td><td>η=Φ⁻¹(π)</td><td>π=Φ(η)</td></tr>
    <tr><td>Complementary log-log</td><td>η=ln[-ln(1-π)]</td><td>π=1-exp[-exp(η)]</td></tr>
  </tbody>
</table>
`
      },
      {
        heading: '12.2 名义响应',
        content: `<p>多项logit模型，本笔记略。</p>`
      },
      {
        heading: '12.3 有序响应',
        content: `<p>累积logit模型，本笔记略。</p>`
      }
    ]
  },

  {
    id: 13,
    module: 'glm',
    title: 'GLM：计数响应变量',
    subtitle: 'GLM: Count Response',
    sections: [
      {
        heading: '13.1 泊松响应',
        content: `
<p>泊松分布的均值 $\\lambda$ 的 MLE 为样本均值（仅含截距时）。通常使用标准连接（log link）。</p>

<p>若 $x_j$ 取两个值 $x_{1j}$ 和 $x_{2j}$：</p>
<div class="math-display">
  $$\\mathbb{E}[y_1]=e^{\\beta_jx_{1j}+\\dots},\\quad \\mathbb{E}[y_2]=e^{\\beta_jx_{2j}+\\dots}$$
</div>
<div class="math-display">
  $$\\frac{\\mathbb{E}[y_2]}{\\mathbb{E}[y_1]}=e^{\\beta_j(x_{2j}-x_{1j})}$$
</div>

<p>$e^{\\beta_j}$ 可解释为 $x_{ij}$ 每变化一单位时 $\\mathbb{E}[y_i]$ 的比例变化。</p>

<h4>暴露度与偏移量（Offset）</h4>
<p>有时观测需要按暴露度加权（如组内人数、保单不满一年）。对泊松log连接GLM，取暴露度的对数作为偏移量：</p>
<div class="math-highlight">
  $$\\ln\\mu_i=\\ln E_i+\\sum_{j=0}^{k}\\beta_jX_{ij}$$
</div>
<p>$\\ln E_i$ 称为offset，是已知的预先确定值。</p>
`
      },
      {
        heading: '13.2 过度离散与负二项模型',
        content: `
<div class="math-display">
  $$\\mathrm{Var}(y_i)= \\phi \\mu_i$$
</div>

<p>过度离散参数估计：</p>
<div class="math-display">
  $$\\hat{\\phi}=\\frac{1}{n-k-1}\\sum_{i=1}^n \\frac{(y_i-\\hat{\\mu}_i)^2}{\\hat{\\mu}_i}$$
</div>

<p>使用φ可能导致没有精确分布对应模型，只能估计矩。一种方法是使用方差大于均值的分布，如负二项分布：$\\mu = \\frac{r(1-p)}{p},\\ \\mathrm{Var}(Y)=\\phi\\mu$，其中 $\\phi=\\frac{1}{p}$。</p>
`
      },
      {
        heading: '13.3 其他计数响应模型',
        content: `
<h4>零膨胀模型（Zero-inflated models）</h4>
<p>假设以概率π产生结构性零，以概率1-π从计数分布h(x)中抽样：</p>
<div class="math-display">
  $$\\Pr(y=j)= \\begin{cases} \\pi+(1-\\pi)h(0) & j=0\\\\ (1-\\pi)h(j) & j>0 \\end{cases}$$
</div>

<p>对均值为μ_i、零成分概率为π_i的泊松零膨胀模型：</p>
<div class="math-display">
  $$\\mathbb{E}[y_i]=(1-\\pi_i)\\mu_i$$
</div>
<div class="math-display">
  $$\\operatorname{Var}(y_i)=(1-\\pi_i)\\mu_i+\\mu_i^2\\pi_i(1-\\pi_i)$$
</div>
<p>方差大于均值。</p>

<h4>栅栏模型（Hurdle models）</h4>
<p>在零截断基础上，对 $j \\gt 0$ 部分去掉 $h(0)$ 并重新归一化（下式均值与方差假定 $h$ 为均值为 $\\mu_i$ 的泊松分布）：</p>
<div class="math-display">
  $$\\Pr(y=j)= \\begin{cases} \\pi & j=0\\\\ k\\,h(j) & j \\gt 0 \\end{cases},\\quad k=\\frac{1-\\pi}{1-h(0)}$$
</div>
<div class="math-display">
  $$\\mathbb{E}[y_i]=k\\mu_i$$
</div>
<div class="math-display">
  $$\\operatorname{Var}(y_i)=k\\mu_i + k(1-k)\\mu_i^2 = \\mathbb{E}[y_i]+k(1-k)\\mu_i^2$$
</div>

<h4>异质性模型（Heterogeneity models）</h4>
<p>假设响应不完全服从单一泊松分布，条件均值中引入随机效应 $\\alpha_i$（$y_i \\mid \\alpha_i \\sim \\text{Poisson}(\\lambda_i)$）：</p>
<div class="math-display">
  $$\\ln \\mathbb{E}[y_i \\mid \\alpha_i] = \\ln \\lambda_i = \\alpha_i + \\boldsymbol{\\beta}' \\boldsymbol{x}_i$$
</div>
<p>设定 $\\mathbb{E}[e^{\\alpha_i}] = 1$ 使截距唯一。令 $\\mu_i = e^{\\boldsymbol{x}_i'\\boldsymbol{\\beta}}$：</p>
<div class="math-display">
  $$\\mathbb{E}[y_i] = \\mu_i$$
</div>
<div class="math-display">
  $$\\mathrm{Var}(y_i) = \\mu_i+\\mu_i^2\\,\\mathrm{Var}(e^{\\alpha_i})$$
</div>
<p>方差大于均值。$\\alpha_i$ 可服从使 $e^{\\alpha_i}$ 服从 Gamma（对应负二项）或 Normal（对应 lognormal，常用）的分布。</p>

<h4>潜变量模型（Latent models）</h4>
<p>假设存在不可观测的离散随机变量影响 $y_i$。条件泊松的离散混合导致方差大于均值。计算上存在多极值和收敛慢的问题。</p>
`
      }
    ]
  },

  {
    id: 14,
    module: 'glm',
    title: 'GLM：拟合度量',
    subtitle: 'GLM: Measures of Fit',
    sections: [
      {
        heading: '14.1 皮尔逊卡方',
        content: `
<p>对于列联表/多项分布拟合优度检验（$G$ 个类别，$n = \\sum n_i$）：</p>
<div class="math-display">
  $$Q=\\sum_{i=1}^G \\frac{(n_i-n\\hat p_i)^2}{n\\hat p_i} = \\sum_{i=1}^G \\frac{n_i^2}{n\\hat p_i}-n$$
</div>
<p>对于泊松计数回归（$n$ 个观测，$k$ 个自变量，自由度 $n-k-1$）：</p>
<div class="math-display">
  $$Q=\\sum_{i=1}^n \\frac{(y_i-\\hat{y}_i)^2}{\\hat{y}_i}$$
</div>
<p>当含截距且使用 log 连接时，$\\sum y_i = \\sum \\hat{y}_i$，可化简为 $Q = \\sum \\frac{y_i^2}{\\hat{y}_i} - \\sum y_i$。</p>
`
      },
      {
        heading: '14.2 似然比检验',
        content: `
<div class="math-highlight">
  $$LRT = 2(\\hat l - \\tilde l)$$
</div>
<p>$\\hat l$为无约束（全）模型对数似然，$\\tilde l$为约束（简化）模型对数似然。近似服从自由度为q的卡方分布（q为约束数）。</p>

<table>
  <thead>
    <tr><th>模型</th><th>对数似然 l(b)</th></tr>
  </thead>
  <tbody>
    <tr><td>Gaussian (Normal)</td><td>$-\\frac{n}{2}\\ln(2\\pi\\sigma^2) - \\sum_{i=1}^{n} \\frac{(y_i-\\mu_i)^2}{2\\sigma^2}$</td></tr>
    <tr><td>Logistic Regression</td><td>$\\sum_{i=1}^{n} [y_i \\ln \\pi_i + (1-y_i)\\ln(1-\\pi_i)]$</td></tr>
    <tr><td>Poisson Regression</td><td>$\\sum_{i=1}^{n} [-\\lambda_i + y_i \\ln \\lambda_i]$</td></tr>
  </tbody>
</table>
`
      },
      {
        heading: '14.3 偏差（Deviance）',
        content: `
<p><strong>饱和模型（Saturated model）</strong>：每个观测一个参数，拟合最好但过拟合最严重，无残差。</p>

<p><strong>Scaled deviance（尺度化偏差）</strong>：比较饱和模型与当前模型的似然比统计量：</p>
<div class="math-display">
  $$D^{*}(\\hat{\\theta}) = 2(l_{saturated} - l_{model})$$
</div>

<p><strong>Deviance（偏差）</strong>：$D(\\hat{\\theta})=\\phi D^{*}(\\hat{\\theta})$</p>

<p>对 Bernoulli 和 Poisson 模型（$\\phi=1$），deviance 等于 scaled deviance。对嵌套模型（共 $\\phi$ 时），似然比统计量等于 scaled deviance 之差（$\\text{df}=q$）。与饱和模型比较时，scaled deviance 在分组/大样本计数条件下近似服从自由度为 $n-k-1$ 的卡方分布。</p>

<h4>正态（Normal）</h4>
<p>饱和模型 $\\mu_i=y_i$，当前模型 $\\mu_i=\\hat{y_i}$，φ=σ²：</p>
<div class="math-display">
  $$D^* = \\frac{\\sum_{i=1}^n (y_i-\\hat y_i)^2}{\\sigma^2}$$
</div>
<div class="math-display">
  $$\\phi D^{*} = \\sum(y_i-\\hat{y}_i)^2 = SSE$$
</div>

<h4>伯努利（Bernoulli）</h4>
<p>φ=1：</p>
<div class="math-display">
  $$D = 2\\sum_{i=1}^{n} \\left( y_i \\ln\\frac{y_i}{\\hat{y}_i} + (1-y_i)\\ln\\frac{1-y_i}{1-\\hat{y}_i} \\right)$$
</div>
<p>若所有 $y_i$ 为 0 或 1：</p>
<div class="math-display">
  $$D = -2\\left(\\sum_{y_i=1} \\ln \\hat{y}_i + \\sum_{y_i=0} \\ln(1-\\hat{y}_i)\\right)$$
</div>

<h4>泊松（Poisson）</h4>
<p>φ=1：</p>
<div class="math-display">
  $$D = 2\\sum_{i=1}^{n} \\left( y_i \\ln\\frac{y_i}{\\hat{y}_i} - (y_i-\\hat{y}_i) \\right)$$
</div>
<p>若模型含截距且使用log连接，$\\sum y_i=\\sum \\hat{y_i}$：</p>
<div class="math-display">
  $$D = 2\\sum_{i=1}^{n} y_i \\ln\\frac{y_i}{\\hat{y}_i}$$
</div>
`
      },
      {
        heading: '14.4 惩罚对数似然检验',
        content: `
<p>可用于非嵌套模型比较：</p>
<div class="math-display">
  $$AIC=-2l+2p$$
</div>
<div class="math-highlight">
  $$BIC=-2l+p\\ln{n}$$
</div>
<p>$n$ 为观测数，$p$ 为估计参数数。增加 $q$ 个参数需使两倍对数似然 $2l$ 至少增加 $2q$（AIC）或 $q\\ln n$（BIC）才值得——即对数似然 $l$ 本身至少需增加 $q$（AIC）或 $\\frac{1}{2}q\\ln n$（BIC）。</p>
`
      },
      {
        heading: '14.5 Max-scaled R² and pseudo-R²',
        content: `
<h4>Max-scaled R²</h4>
<p>GLM中无传统R²，定义：</p>
<div class="math-display">
  $$R^2 = 1-\\left(\\frac{\\exp(l_0/n)}{\\exp(l(\\boldsymbol b)/n)}\\right)^2 = 1 - \\exp\\left(\\frac{2(l_0-l(\\boldsymbol b))}{n}\\right)$$
</div>
<p>$l_0$ 为仅含截距模型的最大对数似然。此 $R^2$ 范围为 $0 \\le R^2 \\lt 1$。</p>

<p>为使完美模型可达 1（适用于离散型 GLM，如 Logistic 回归，此时 $l_{\\max} \\le 0$）：</p>
<div class="math-display">
  $$\\text{max-scaled }R^2=\\frac{R^2}{1-\\exp(2l_0/n)}$$
</div>

<h4>Pseudo-R²</h4>
<div class="math-display">
  $$\\text{pseudo-}R^2 = \\frac{l(\\mathbf{b}) - l_0}{l_{max} - l_0}$$
</div>
<p>$l_{max}$ 为饱和模型对数似然。对正态线性回归（在尺度参数 $\\sigma^2$ 固定时），pseudo-$R^2$ 退化为 $R^2$。</p>
`
      },
      {
        heading: '14.6 残差',
        content: `
<p>残差用于：识别额外协变量或非线性模式、识别离群值、展示单个观测影响、展示异方差和时间趋势。原始残差在非线性模型中无意义。</p>

<h4>Pearson residuals（皮尔逊残差）</h4>
<div class="math-display">
  $$q_i = \\frac{y_i - \\hat{y}_i}{\\sqrt{\\operatorname{Var}(y_i)}}$$
</div>
<ul>
  <li>Poisson: $q_i = \\frac{y_i - \\hat{y}_i}{\\sqrt{\\hat{y}_i}}$</li>
  <li>Bernoulli: $q_i = \\frac{y_i - \\hat{y}_i}{\\sqrt{\\hat{y}_i(1-\\hat{y}_i)}}$</li>
</ul>
<p>平方和等于Pearson卡方统计量，受离群值影响大。</p>

<h4>Deviance residuals（偏差残差）</h4>
<div class="math-display">
  $$d_i = \\operatorname{sign}(y_i-\\hat y_i)\\sqrt{2\\left(\\ln f(y_i;\\theta_{i,\\mathrm{sat}})-\\ln f(y_i;\\hat\\theta_i)\\right)}$$
</div>
<ul>
  <li>Poisson: $d_i = \\operatorname{sign}(y_i - \\hat{y}_i)\\sqrt{2\\left(y_i \\ln\\frac{y_i}{\\hat{y}_i} - (y_i - \\hat{y}_i)\\right)}$</li>
  <li>Bernoulli: $d_i = \\operatorname{sign}(y_i - \\hat{y}_i)\\sqrt{2\\left(y_i \\ln\\frac{y_i}{\\hat{y}_i} + (1-y_i)\\ln\\frac{1-y_i}{1-\\hat{y}_i}\\right)}$</li>
</ul>
`
      }
    ]
  },

  {
    id: 16,
    module: 'trees',
    title: '决策树',
    subtitle: 'Decision Trees',
    sections: [
      {
        heading: '16.1 构建决策树',
        content: `
<p><strong>回归树：</strong>连续响应变量的最优树是使 RSS（残差平方和，Residual Sum of Squares）最小的树：</p>
<div class="math-display">
  $$\\sum_{j=1}^{J}\\sum_{i\\in R_j}(y_i-\\hat y_{R_j})^2$$
</div>
<p>其中 J 为终端节点（叶子）个数，$R_j$ 为第 j 个区域，$\\hat{y}_{R_j}$ 为该区域训练观测的均值。</p>

<h4>代价复杂度剪枝（Cost complexity pruning）</h4>
<div class="math-highlight">
  $$\\sum_{m=1}^{|T|}\\sum_{i:x_i\\in R_m}(y_i-\\hat y_{R_m})^2+\\alpha|T|$$
</div>
<p>其中 $|T|$ 为终端节点数，$\\alpha$ 为调优参数。$\\alpha$ 越大，对复杂树惩罚越重，得到越小的子树。通过交叉验证选择最优 $\\alpha$。</p>

<h4>分类误差率（Classification error rate）</h4>
<p>在终端节点 $R_m$ 中，误分类比例为：</p>
<div class="math-highlight">
$$E = 1 - \\frac{1}{|R_m|}\\sum_{i\\in R_m} I(y_i = \\hat{y}_{R_m}) = 1 - \\max_k \\hat{p}_{mk}$$
</div>
<p>其中 $\\hat{y}_{R_m}$ 是节点 $R_m$ 中的多数类，$I(\\cdot)$ 为示性函数，$\\hat{p}_{mk}$ 为第 $m$ 个节点中第 $k$ 类观测的比例。分类树也可用基尼系数（Gini index）或交叉熵（entropy）作为分裂准则，它们对节点纯度更敏感。</p>

<h4>决策树的优点</h4>
<ul>
  <li>易于解释和说明</li>
  <li>可以可视化呈现</li>
  <li>可直接处理类别变量，无需构造哑变量</li>
  <li>模拟人类决策过程</li>
  <li>无需对预测变量做标准化或对数变换（对特征量纲不敏感）</li>
</ul>
`
      },
      {
        heading: '16.2 Bagging、随机森林、提升',
        content: `
<h4>16.2.1 Bagging（装袋）</h4>
<p>Bootstrap aggregation（自助聚合）：对原始数据集进行有放回抽样，生成 B 个自助样本，每个样本观测数与原始数据相同（n），分别构建 B 棵决策树。</p>
<ul>
  <li>回归问题：取 B 棵树预测的平均值</li>
  <li>分类问题：取 B 棵树的多数投票</li>
</ul>

<p><strong>优点：</strong></p>
<ul>
  <li>降低方差（对高方差模型如未剪枝深树尤其有效）</li>
  <li>增加 $B$（树的数量）不会导致过拟合</li>
</ul>

<h4>16.2.2 随机森林（Random forests）</h4>
<ol>
  <li>从训练数据集生成 B 个 bootstrap 样本</li>
  <li>对每个样本用递归二叉分裂构建树——每次分裂时，仅从随机选取的 k 个预测变量子集中选择最优分裂变量（k ≈ √p 用于分类，k ≈ p/3 用于回归）</li>
  <li>对 B 棵树的结果取平均（回归）或多数投票（分类）</li>
</ol>

<p><strong>递归二叉分裂（recursive binary splitting）</strong>：每次分裂将当前节点划分为两个子节点，递归地进行直到满足停止条件。</p>

<p><strong>优点：</strong></p>
<ul>
  <li>降低方差</li>
  <li>当 k = p 时，随机森林退化为 Bagging</li>
  <li>减小 k 可降低各棵树预测之间的相关性，从而更有效地降低方差</li>
</ul>

<h4>16.2.3 Boosting（提升）</h4>
<p>与 Bagging 不同，Boosting 不涉及 bootstrap 重抽样，而是顺序地拟合树：每棵树拟合的是前一棵树的残差（或伪残差），并对前一轮预测错误的观测赋予更高权重（AdaBoost）或沿负梯度方向逐步逼近（梯度提升）。</p>

<p><strong>优点：</strong></p>
<ul>
  <li>不涉及自助抽样</li>
  <li>降低偏差（通过顺序校正残差）</li>
  <li>增加 $B$（迭代次数）可能导致过拟合（与 Bagging 相反）</li>
  <li>$B$ 通过交叉验证选择</li>
</ul>

<h4>Bagging / Random Forest / Boosting 对比</h4>
<table>
  <thead>
    <tr><th>方法</th><th>抽样方式</th><th>树之间关系</th><th>随 $B$ 增大</th><th>主要作用</th></tr>
  </thead>
  <tbody>
    <tr><td>Bagging</td><td>bootstrap 重抽样</td><td>相互独立</td><td>不过拟合</td><td>降方差</td></tr>
    <tr><td>Random Forest</td><td>bootstrap 重抽样 + 随机特征子集</td><td>相关性降低</td><td>不过拟合</td><td>降方差</td></tr>
    <tr><td>Boosting</td><td>不重抽样，顺序拟合残差</td><td>顺序依赖</td><td>可能过拟合（$B$ 用 CV 选择）</td><td>降偏差</td></tr>
  </tbody>
</table>
`
      }
    ]
  },

  {
    id: 17,
    module: 'unsupervised',
    title: '主成分分析',
    subtitle: 'Principal Components Analysis',
    sections: [
      {
        heading: '17.1 载荷与得分',
        content: `
<p>主成分是原始变量的线性组合：</p>
<div class="math-highlight">
$$Z_m = \\sum_{j=1}^{p} \\phi_{jm} X_j$$
</div>
<ul>
  <li>$\\phi_{jm}$ 是第 m 个主成分在 $X_j$ 上的<strong>载荷</strong>（loading）</li>
  <li>$z_{im}$ 是第 i 个观测在第 m 个主成分上的<strong>得分</strong>（score），$1 \\le i \\le n,\\, 1 \\le m \\le M$</li>
</ul>

<p>载荷 $\\phi_{jm}$ 的选择满足（假设 $X$ 已中心化）：</p>
<div class="math-display">
$$\\text{maximize}\\, \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\sum_{j=1}^{p} \\phi_{jm} x_{ij} \\right)^2 = \\operatorname{Var}(Z_m)$$
</div>

<p><strong>约束：</strong></p>
<div class="math-display">$$\\sum_{j=1}^{p} \\phi_{jm}^2 = 1$$</div>
<div class="math-display">$$\\sum_{j=1}^{p} \\phi_{jk}\\phi_{jm} = 0 \\quad \\text{for } k \\lt m$$</div>
<p>（正交性约束；当 m = 1 时该条件为空，即真空条件）</p>
`
      },
      {
        heading: '17.2 双标图（Biplots）',
        content: `
<p>双标图同时展示观测（scores 在主成分平面上的投影）与变量（loadings 向量），用于识别离群观测并理解每个变量与主成分的关系。</p>
`
      },
      {
        heading: '17.3 近似重构',
        content: `
<p>用前 $M$ 个主成分近似原始数据（假设 $X$ 已中心化）：</p>
<div class="math-highlight">
$$x_{ij} \\approx \\sum_{m=1}^{M} z_{im} \\phi_{jm}$$
</div>
<p>这是 PCA 降维的本质：用 M 个主成分（而非 p 个原始变量）近似重构数据。</p>
`
      },
      {
        heading: '17.4 标准化（Scaling）',
        content: `
<p>若各变量量纲或方差不同（如身高与体重），方差大的变量会主导主成分，因此必须先对每个变量标准化（通常减去均值再除以标准差）后再作 PCA。</p>
`
      },
      {
        heading: '17.5 方差解释比例（PVE）',
        content: `
<p>假设 X 已中心化：</p>
<div class="math-display">$$\\sum_{j=1}^{p} \\operatorname{Var}(X_j) = \\sum_{j=1}^{p} \\frac{1}{n} \\sum_{i=1}^{n} x_{ij}^2$$</div>
<div class="math-display">$$\\operatorname{Var}(Z_m) = \\frac{1}{n}\\sum_{i=1}^{n} z_{im}^2 = \\frac{1}{n}\\sum_{i=1}^{n} \\left( \\sum_{j=1}^{p} \\phi_{jm} x_{ij} \\right)^2$$</div>

<p>第 m 个主成分解释的方差比例：</p>
<div class="math-highlight">
$$\\text{PVE}_m = \\dfrac{\\operatorname{Var}(Z_m)}{\\sum_{j=1}^{p} \\operatorname{Var}(X_j)}$$
</div>

<p>通常用累计 PVE 选择保留的主成分个数 M（如保留使累计 PVE ≥ 80% 的最小 M）。</p>
`
      }
    ]
  },

  {
    id: 18,
    module: 'unsupervised',
    title: '聚类分析',
    subtitle: 'Cluster Analysis',
    sections: [
      {
        heading: '18.1 K 均值聚类',
        content: `
<p>K-means 目标：最小化簇内平方和（WCV，within-cluster variation）：</p>
<div class="math-highlight">
$$\\operatorname{minimize} \\sum_{k=1}^{K} \\frac{1}{|C_k|} \\sum_{i,i'\\in C_k} \\sum_{j=1}^{p} \\big(x_{ij} - x_{i'j}\\big)^2$$
</div>
<p>其中 $|C_k|$ 是簇 $C_k$ 中的观测数。该目标等价于最小化各观测到其簇质心的距离平方和。</p>

<h4>Minkowski 距离（闵可夫斯基距离）</h4>
<p>对两个 p 维向量，距离阶数记为 q：</p>
<div class="math-display">$$\\operatorname{dist}(\\vec x_i,\\vec x_j)=\\left(\\sum_{l=1}^{p} \\big|x_{il}-x_{jl}\\big|^q\\right)^{\\frac{1}{q}}$$</div>

<ul>
  <li><strong>q = 1</strong>：Manhattan 距离（曼哈顿距离）
    <div class="math-display">$$\\|\\vec x_i-\\vec x_j\\|=\\sum_{l=1}^{p} \\big|x_{il}-x_{jl}\\big|$$</div>
  </li>
  <li><strong>q = 2</strong>：Euclidean 距离（欧氏距离）
    <div class="math-display">$$\\|\\vec x_i-\\vec x_j\\|=\\sqrt{\\sum_{l=1}^{p} \\big(x_{il}-x_{jl}\\big)^2}$$</div>
  </li>
  <li><strong>q = ∞</strong>：Chebyshev 距离（切比雪夫距离）
    <div class="math-display">$$\\|\\vec x_i-\\vec x_j\\|=\\max_{l}\\big|x_{il}-x_{jl}\\big|$$</div>
  </li>
</ul>

<blockquote>注：用 q 表示距离阶数，避免与变量个数 p 冲突。</blockquote>

<h4>K-means 补充要点</h4>
<ul>
  <li>K 需预先指定</li>
  <li>算法可能收敛到局部最优，应多次随机初始化取最优</li>
  <li>结果对变量尺度敏感，需先标准化</li>
</ul>
`
      },
      {
        heading: '18.2 层次聚类',
        content: `
<p>簇间距离（linkage）的定义方式：</p>
<ul>
  <li><strong>Complete linkage（完全连接）</strong>：簇间最大距离</li>
  <li><strong>Single linkage（单连接）</strong>：簇间最小距离</li>
  <li><strong>Average linkage（平均连接）</strong>：簇间平均距离</li>
  <li>补充：<strong>Ward's linkage（沃德法）</strong>：使合并后簇内平方和增量最小的连接方式</li>
</ul>
`
      },
      {
        heading: '18.3 聚类的注意事项',
        content: `
<ul>
  <li>必须标准化所有变量（不同量纲会扭曲距离）</li>
  <li>聚类标签编号（1,2,3,…）没有内在含义，可任意交换</li>
  <li>层次聚类合并不可逆（无法撤销已做的合并）</li>
  <li>单连接对链条效应/离群值敏感；K 的选择（肘部法、轮廓系数）没有唯一答案</li>
</ul>
`
      }
    ]
  },

  {
    id: 19,
    module: 'timeseries',
    title: '时间序列基础',
    subtitle: 'Time Series: Basics',
    sections: [
      {
        heading: '19.1 引言',
        content: `
<p>时间序列是按时间顺序排列的观测序列，核心目标是识别数据中的模式并据此预测未来。</p>
`
      },
      {
        heading: '19.2 均值与方差',
        content: `
<p><strong>（弱）平稳性（Weakly Stationary）</strong>：序列的均值、方差恒定，且自相关仅是滞后阶数 k 的函数、与时间 t 无关。</p>

<p>样本方差：</p>
<div class="math-display">$$s^2 = \\frac{\\sum_{t=1}^{T}(y_t-\\bar{y})^2}{T-1}$$</div>

<p>滞后 k 的样本自相关：</p>
<div class="math-highlight">
$$r_k = \\frac{\\sum_{t=k+1}^{T}(y_{t-k}-\\bar{y})(y_t-\\bar{y})}{\\sum_{t=1}^{T}(y_t-\\bar{y})^2}$$
</div>
`
      },
      {
        heading: '19.3 白噪声（White noise）',
        content: `
<p><strong>白噪声特征：</strong></p>
<ul>
  <li>平稳</li>
  <li>各项相互独立</li>
  <li>均值 μ 与方差 σ² 均为常数（σ² &gt; 0，通常假定 μ = 0）</li>
  <li>所有大于 0 的滞后自相关为 0</li>
  <li>随时间无可见模式</li>
</ul>

<p><strong>白噪声的最优预测</strong>：白噪声无记忆性，未来任意期的预测均为均值：</p>
<div class="math-highlight">
$$\\hat{y}_{T+l} = \\bar{y} \\quad \\text{for any } l$$
</div>

<p><strong>白噪声的预测区间：</strong></p>
<div class="math-display">$$\\bar{y}\\pm t_{T-1,1-\\alpha/2}\\, s_y \\sqrt{1+\\frac{1}{T}}$$</div>

<p><strong>Filter（过滤）</strong>：将时间序列化简为白噪声的过程（如差分、取对数）。</p>
<p><strong>Irreducible（不可约误差）</strong>：无法由模式解释的不确定性。</p>
`
      },
      {
        heading: '19.4 随机游走（Random walks）',
        content: `
<ul>
  <li>非平稳</li>
  <li>初始水平 y₀ 加上白噪声的累积
    <div class="math-display">$$y_t = y_{t-1}+c_t,\\quad t\\ge 1$$</div>
  </li>
  <li>设白噪声序列 $c_t$ 的均值为 $\\mu_c$、方差为 $\\sigma_c^2$：
    <div class="math-display">$$\\mathbb{E}[y_t]=y_0+t\\mu_c,\\quad \\mathrm{Var}(y_t)=t\\sigma_c^2$$</div>
  </li>
  <li>若 $\\mu_c = 0$：随机游走（非平稳）</li>
  <li>若 $\\mu_c \\neq 0$：带漂移的随机游走（random walk with drift），$\\mu_c$ 称为漂移（drift）</li>
</ul>

<p><strong>随机游走的预测：</strong></p>
<div class="math-display">$$\\hat y_{T+l}=y_T + l\\bar c$$</div>
<p>其中 $l$ 为预测期数，$\\bar{c}$ 为 $c_t$ 的样本均值。</p>

<p><strong>随机游走 95% 预测区间：</strong></p>
<div class="math-display">$$y_{T}+l\\bar{c}\\pm 2s_{c}\\sqrt{l}$$</div>
<p>其中 $s_c$ 为 $c_t$ 的样本标准差。$l$ 期前瞻预测的标准误为 $s_c\\sqrt{l}$。</p>

<h4>随机游走的性质</h4>
<ul>
  <li>一阶差分 $y_t - y_{t-1}$ 为白噪声</li>
  <li>辨识特征：
    <ul>
      <li>数值以恒定速率变化（均值随 t 线性增长）</li>
      <li>方差是时间的线性函数</li>
      <li>差分后的序列为白噪声（均值方差恒定）</li>
      <li>差分序列的标准差显著低于原序列</li>
    </ul>
  </li>
</ul>

<h4>19.4.1 区分随机游走与线性趋势</h4>
<p>线性趋势：</p>
<div class="math-display">$$y_t=\\beta_0+\\beta_1 t+\\varepsilon_t$$</div>
<p>随机游走：</p>
<div class="math-display">$$y_t=y_0+\\mu_c t + \\sum_{j=1}^t \\varepsilon_j$$</div>
<ul>
  <li>当 β₁ = μ_c 时两者均值相同，但方差不同</li>
  <li>线性趋势：方差恒定（误差项为白噪声）</li>
  <li>随机游走：方差随时间增长（累积误差项本身是随机游走：$u_t = \\sum_{j=1}^t \\varepsilon_j$）</li>
  <li>若漂移 μ_c = 0，两者的比较不清晰</li>
</ul>

<h4>过滤（Filtering）示例</h4>
<ul>
  <li>差分（Differencing）</li>
  <li>取对数（log，可稳定方差）</li>
  <li>对对数序列再差分（take differences of log）</li>
</ul>
`
      },
      {
        heading: '19.5 控制图（Control charts）',
        content: `
<p>控制图用于监控时间序列的均值或方差是否随过程变化（如 X-bar 控制图）。若观测值超出控制限（通常为均值 ± 2 或 3 倍标准差），表明过程可能失去控制。控制图常用于质量控制与精算运营监控。</p>
`
      },
      {
        heading: '19.6 预测评估',
        content: `
<table>
  <thead>
    <tr><th>度量</th><th>公式</th></tr>
  </thead>
  <tbody>
    <tr><td>平均误差统计量 (ME)</td><td>$\\displaystyle ME = \\frac{1}{T-T_1}\\sum_{t=T_1+1}^{T} e_t$</td></tr>
    <tr><td>平均百分比误差 (MPE)</td><td>$\\displaystyle MPE = \\frac{100}{T-T_1}\\sum_{t=T_1+1}^{T} \\frac{e_t}{y_t}$</td></tr>
    <tr><td>均方误差 (MSE)</td><td>$\\displaystyle MSE = \\frac{1}{T-T_1}\\sum_{t=T_1+1}^{T} e_t^2$</td></tr>
    <tr><td>平均绝对误差 (MAE)</td><td>$\\displaystyle MAE = \\frac{1}{T-T_1}\\sum_{t=T_1+1}^{T} \\left| e_t \\right|$</td></tr>
    <tr><td>平均绝对百分比误差 (MAPE)</td><td>$\\displaystyle MAPE = \\frac{100}{T-T_1}\\sum_{t=T_1+1}^{T} \\left| \\frac{e_t}{y_t} \\right|$</td></tr>
  </tbody>
</table>
<p>其中 $e_t = y_t - \\hat{y}_t$ 为预测误差，$T - T_1$ 为评估点的个数。</p>
`
      }
    ]
  },

  {
    id: 20,
    module: 'timeseries',
    title: '自回归模型',
    subtitle: 'Time Series: Autoregressive Models',
    sections: [
      {
        heading: '20.1 AR(1) 模型',
        content: `
<p><strong>过程定义</strong>：每项由前一项加白噪声扰动构成：</p>
<div class="math-highlight">
$$y_t = \\beta_0 + \\beta_1 y_{t-1} + \\varepsilon_t$$
</div>

<p><strong>平稳性条件</strong>：当且仅当 $|\\beta_1| \\lt 1$ 时过程平稳。</p>

<p><strong>自相关函数：</strong></p>
<div class="math-display">$$\\rho_k = \\beta_1^k$$</div>

<p><strong>系数估计：</strong></p>
<div class="math-display">$$b_1 \\approx r_1,\\quad b_0 \\approx \\bar{y}(1 - r_1)$$</div>

<p><strong>扰动项方差估计：</strong></p>
<div class="math-display">$$s^2 = \\widehat{\\operatorname{Var}}(\\varepsilon_t) = \\dfrac{1}{T-3}\\sum_{t=2}^{T}(e_t - \\bar{e})^2$$</div>
<p>（和中含 T-1 项，估计 β₀ 与 β₁ 用掉 2 个自由度，剩余 T-3 个自由度）</p>

<p><strong>平稳 $y_t$ 的方差：</strong></p>
<div class="math-highlight">
$$\\operatorname{Var}(y_t) = \\dfrac{\\operatorname{Var}(\\varepsilon_t)}{1-\\beta_1^2}$$
</div>

<h4>$b_1$ 取值的含义</h4>
<ul>
  <li>$b_1 = 0$：$y_t$ 为白噪声</li>
  <li>$b_1 = 1$：$y_t$ 为随机游走（需 $\\beta_0 = 0$；若 $\\beta_0 \\neq 0$ 则为带漂移随机游走）</li>
  <li>$-1 \\lt b_1 \\lt 1$：$y_t$ 平稳</li>
  <li>$-1 \\lt b_1 \\lt 0$：过程平稳且呈交替振荡（若 $b_1 \\le -1$ 则非平稳发散振荡）</li>
</ul>

<h4>β₁ 取值与时间序列行为</h4>
<table>
  <thead>
    <tr><th>β₁</th><th>时间序列行为</th></tr>
  </thead>
  <tbody>
    <tr><td>+0.99</td><td>强正自相关；缓慢漂移</td></tr>
    <tr><td>+0.50</td><td>中等正自相关；温和摆动</td></tr>
    <tr><td>-0.90</td><td>强负自相关；剧烈振荡</td></tr>
    <tr><td>-0.99</td><td>极端负自相关；剧烈抖动</td></tr>
    <tr><td>0</td><td>白噪声；无记忆，随机波动</td></tr>
  </tbody>
</table>

<h4>白噪声检验</h4>
<p>检验第 k 阶自相关是否为零（即序列是否为白噪声）：</p>
<p>检验统计量：</p>
<div class="math-display">$$\\frac{r_k}{1/\\sqrt{T}} = \\sqrt{T}\\, r_k$$</div>
<div class="math-display">$$H_0: \\rho_k = 0,\\quad H_1: \\rho_k \\ne 0$$</div>
<p>若 $\\left|\\dfrac{r_k}{1/\\sqrt{T}}\\right| \\ge z_{1-\\alpha/2}$ 则拒绝 $H_0$；经验法则：若 $|\\sqrt{T}\\, r_k| \\gt 2$（$\\approx z_{0.975}$）则拒绝。</p>

<p><strong>残差：</strong></p>
<div class="math-display">$$e_t=y_t-(b_0+b_1 y_{t-1})$$</div>
`
      },
      {
        heading: '20.2 AR(1) 预测',
        content: `
<p>省略 $\\varepsilon_t$ 得到点预测（用估计系数 $b_0, b_1$）：</p>
<div class="math-display">$$\\hat y_{T+1}=b_0+b_1 y_{T}$$</div>

<p><strong>$k$ 期预测误差的估计方差：</strong></p>
<div class="math-highlight">
$$\\widehat{\\operatorname{Var}}(y_{T+k} - \\hat y_{T+k}) = s^2 \\sum_{t=1}^{k}b_1^{2(t-1)}$$
</div>
<p>其中 $s^2$ 为误差项的估计方差。对 1 步预测，和式中只有一项 $1$，因此 $\\widehat{\\operatorname{Var}}(y_{T+1} - \\hat y_{T+1}) = s^2$。</p>

<p><strong>95% 预测区间：</strong></p>
<div class="math-display">$$\\hat y_{T+k}\\pm 2s\\sqrt{\\sum_{t=1}^{k}b_1^{2(t-1)}}$$</div>
`
      }
    ]
  }
];

const ERRATA = [
  {
    ch: 'Ch 1',
    title: '章节名称修正',
    from: 'Flexibly and Interpretability',
    to: 'Flexibility vs Interpretability'
  },
  {
    ch: 'Ch 3',
    title: 'RSE 定义澄清',
    from: 'RSE是Y的标准差的估计量',
    to: 'RSE是误差项ε的标准差σ的估计量（即给定X时Y的条件标准差），不是Y的边际标准差'
  },
  {
    ch: 'Ch 7',
    title: 'AIC 公式修正与准则方向',
    from: 'AIC公式非标准形式；Adjusted R²越小越好（错误）',
    to: 'AIC采用标准形式；C_p/AIC/BIC 越小越好，Adjusted R² 越大越好'
  },
  {
    ch: 'Ch 12',
    title: 'Odds 与 Odds Ratio 概念区分',
    from: 'π/(1-π)称为odds ratio；π是odds',
    to: 'π/(1-π)称为odds（优势）；π是概率（probability）；两个odds的比值才是odds ratio（优势比）'
  },
  {
    ch: 'Ch 5',
    title: '共线性处理表述修正',
    from: '引入新变量有助于缓解共线性',
    to: '引入与现有变量正交的新变量有助于缓解共线性'
  },
  {
    ch: '全文',
    title: '拼写修正',
    from: 'corrlelation, covarience, sgnificance, staatistics, budge parameter',
    to: 'correlation, covariance, significance, statistics, budget parameter'
  },
  {
    ch: 'Ch 14',
    title: 'BIC 公式修正',
    from: 'BIC公式形式有误',
    to: 'BIC = -2l + p·ln(n)'
  },
  {
    ch: 'Ch 16',
    title: '分类误差率公式修正',
    from: 'Classification error rate: 77890（占位符错误）',
    to: 'E = 1 - (1/|R_m|)Σ_i I(y_i = ŷ_{R_m}) = 1 - max_k p̂_{mk}，衡量终端节点 R_m 中训练观测被误分类的比例'
  },
  {
    ch: 'Ch 16',
    title: '递归二叉分裂概念修正',
    from: 'Construct a tree for each sample using recursive binary splitting (only 2 spots in each leaf)',
    to: '递归二叉分裂（recursive binary splitting）指每次分裂将当前节点划分为两个子节点，而非"每个叶子只有 2 个点"'
  },
  {
    ch: 'Ch 16',
    title: 'Bagging 适用范围与决策树特性补充',
    from: '仅暗示 Bagging 适用于回归；未明确树无需标准化',
    to: 'Bagging 不仅适用于连续响应（回归取平均），也适用于分类响应（多数投票）；决策树无需对预测变量做标准化或对数变换'
  },
  {
    ch: 'Ch 17',
    title: 'PVE 分母下标统一',
    from: 'PVE 公式中分母下标与其余公式不一致（Σ_{i=1}^{p} Var(X_i)）',
    to: '统一为 Σ_{j=1}^{p} Var(X_j)，并注明公式假设所有 X 已中心化'
  },
  {
    ch: 'Ch 18',
    title: 'Minkowski 距离阶数符号修正',
    from: '距离阶数符号与变量个数 p 冲突',
    to: '用 q 表示距离阶数（q=1 Manhattan, q=2 Euclidean, q=∞ Chebyshev），变量个数保持 p'
  },
  {
    ch: 'Ch 19',
    title: '白噪声方差定义修正',
    from: '白噪声定义「σ² = 0」',
    to: '应为常数方差 σ² > 0（均值与方差均为常数，通常假定 μ = 0）'
  },
  {
    ch: 'Ch 19',
    title: '白噪声最优预测修正',
    from: '白噪声预测「y_{T+l} = y_T」',
    to: '白噪声无记忆性，最优预测为均值 ŷ_{T+l} = ȳ（而非最后一个观测 y_T）'
  },
  {
    ch: 'Ch 19',
    title: '随机游走与线性趋势比较条件修正',
    from: 'both have the same mean if k = μ_c',
    to: '应为 if β₁ = μ_c'
  },
  {
    ch: 'Ch 19',
    title: '19.5 控制图内容补充',
    from: '原 19.5 Control charts 为空',
    to: '补充控制图用途：用于监控时间序列的均值或方差是否随过程变化，若观测超出控制限（均值 ± 2~3 倍标准差），表明过程可能失去控制'
  },
  {
    ch: 'Ch 20',
    title: '白噪声检验假设修正',
    from: 'H₀: ρ₀ = 0',
    to: '应为 H₀: ρ_k = 0（检验第 k 阶自相关是否为零）'
  },
  {
    ch: 'Ch 20',
    title: '随机游走条件补充',
    from: '「b₁ = 1, y_t ~ random walk」未说明截距条件',
    to: '需 β₀ = 0 才是纯随机游走；若 β₀ ≠ 0 则为带漂移随机游走'
  },
  {
    ch: 'Ch 2',
    title: '回归假设与矩阵方程修正',
    from: '误差项 ε_i 与 X、Y 独立；模型写为 Xβ = y',
    to: 'ε_i 与 X 独立且相互独立（不能与 Y 独立）；模型为 y = Xβ + ε'
  },
  {
    ch: 'Ch 5',
    title: '学生化残差自由度修正',
    from: '若 y_i 异常高或低，此残差近似服从 t_{n-k-1}',
    to: '剔除第 i 个观测后自由度为 n-k-2，在正常模型假设下外部学生化残差服从 t_{n-k-2}'
  },
  {
    ch: 'Ch 7',
    title: '参数计数与 Adjusted R² 自由度统一',
    from: '子集自变量个数与含截距参数个数混用为 p，导致 Adjusted R² 出现 n-p-1 偏差，且将不同基准的 C_p/AIC 等同',
    to: '区分自变量数 d 与参数数 p=d+1，Adjusted R² 分母自由度统一为 n-d-1=n-p，并区分 Frees 与 ISLR 形式'
  },
  {
    ch: 'Ch 8',
    title: 'PCR 名称与 Lasso 软阈值条件',
    from: 'Principal Components Analysis (PCR)；仅给出 β̂₁>0 时的 Lasso 解',
    to: '修正为 Principal Components Regression (PCR)，并补全 Lasso 分段软阈值解'
  },
  {
    ch: 'Ch 11',
    title: 'GLM 描述与过度离散公式修正',
    from: 'Y 是均值的函数；标准连接得到无偏估计；过度离散公式求和上界 n 与 N 混用',
    to: '修正为线性预测子连接均值的函数 g(E[Y])，标准连接具有充分统计量等性质，统一过度离散下标并注明名义方差'
  },
  {
    ch: 'Ch 13',
    title: '异质性模型对数均值修正',
    from: 'ln y_i | α_i = α_i + β\'x_i（对计数响应直接取对数）',
    to: '修正为对条件均值取对数：ln E[y_i | α_i] = ln λ_i = α_i + β\'x_i'
  },
  {
    ch: 'Ch 14',
    title: 'AIC/BIC 似然增量阈值与拼写修正',
    from: '增加 q 个参数需使对数似然增加 2q（AIC）或 q·ln n（BIC）；deviation 拼写错误',
    to: '两倍对数似然 2l 需增加 2q 或 q·ln n（即对数似然 l 至少增加 q 或 0.5q·ln n）；修正为 deviance'
  },
  {
    ch: 'Ch 16',
    title: '回归树损失名称与符号统一',
    from: '使 MSE（残差平方和）最小；树数量同时使用 B 与 b',
    to: '修正为 RSS（残差平方和），全文统一使用 B 表示树的数量/迭代次数'
  }
];

const MODULES = [
  { id: 'foundation', name: '基础模块', chapters: [1, 2], color: 'var(--c-foundation)' },
  { id: 'inference', name: '推断模块', chapters: [3, 4], color: 'var(--c-inference)' },
  { id: 'diagnosis', name: '诊断模块', chapters: [5, 6], color: 'var(--c-diagnosis)' },
  { id: 'selection', name: '模型选择模块', chapters: [7, 8], color: 'var(--c-selection)' },
  { id: 'prediction', name: '预测模块', chapters: [9, 10], color: 'var(--c-prediction)' },
  { id: 'glm', name: 'GLM 模块', chapters: [11, 12, 13, 14], color: 'var(--c-glm)' },
  { id: 'trees', name: '树模型模块', chapters: [16], color: 'var(--c-trees)' },
  { id: 'unsupervised', name: '无监督学习模块', chapters: [17, 18], color: 'var(--c-unsupervised)' },
  { id: 'timeseries', name: '时间序列模块', chapters: [19, 20], color: 'var(--c-timeseries)' }
];
