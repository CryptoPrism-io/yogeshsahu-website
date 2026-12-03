import type { CaseStudyContent, RelatedProject } from './types';

export const cryptoprismReturnModels: CaseStudyContent = {
  slug: 'cryptoprism-return-models',
  cluster: 'A',
  archetype: 'Founder-Operator',
  oneLineTagline:
    'LightGBM models that rank crypto coins each day by their expected 3-day move, with a rule-based market regime gate. A research model whose clean backtests lost money, and I say so.',
  sourceFile: '',

  leadershipLens: {
    call: 'One gradient-boosted tree model (LightGBM) as the core, with neural nets only as extra inputs. I chose this over a stack of competing models because trees train fast on tabular features and explain themselves through feature importance.',
    bet: 'That stripping out Bitcoin moves and ranking each coin against the rest of the market would expose signal that raw price features hide. On one 14-day test window it did: the price-only model reached a test IC of about 0.11.',
    tradeoff: 'The LSTM and TCN embeddings are used only when training. The live inference job leaves them empty, so the training and live inputs are not the same. I accepted that gap to ship daily signals sooner, and it is the first thing I would close.',
    outcome: 'Daily inference and a weekly retrain still run on schedule. No live system uses the signals. The clean rolling backtests that used these models lost money, so the model stays a research tool.',
    coordinated: 'Kept one stable output table for two sibling projects: the news pipeline feeds it, and the paper-trading bot and its backtests read from it and retrain it.',
    nextStep: 'Run price-only and news-augmented side by side on the same windows, with trading costs, before adding any more features. Then either run the embeddings at inference or drop them.',
  },

  exhibit: {
    title: 'From daily features to a gated coin ranking',
    stages: [
      { label: 'Label', note: 'Mark each coin-day up, down or flat by its 3-day forward return.' },
      { label: 'Features', note: 'Technical tables, BTC residuals, cross-coin ranks and, in one variant, news.' },
      { label: 'Train', note: 'LightGBM on a rolling split: 21 days validation, 14 days test.' },
      { label: 'Score', note: 'Rank coins daily and z-score each score over 30 days.' },
      { label: 'Gate', note: 'A 4-state regime detector decides direction and size.' },
    ],
    checksTitle: 'What the evidence says',
    checks: [
      { label: 'Ranks better than random on one 14-day test window', verdict: 'yes', state: 'pass' },
      { label: 'News features clearly beat price only', verdict: 'not shown', state: 'fail' },
      { label: 'Embeddings run at live inference', verdict: 'no', state: 'fail' },
      { label: 'Makes money in clean rolling backtests', verdict: 'no', state: 'fail' },
    ],
    caption: 'The model learned something on a short test window. It did not survive honest backtests.',
  },

  sections: [
    {
      number: '01',
      eyebrow: 'The question',
      title: 'Which coins will do better over the next three days',
      blocks: [
        {
          type: 'prose',
          body: 'Most crypto coins move with Bitcoin. A model that only learns "buy when Bitcoin is up" is not useful. I wanted a daily ranking of coins: which ones are likely to beat the rest over the next three days, and which are likely to lag.\nThe universe is every coin with an average market cap above $50M over the last 30 days. Smaller coins are too thin and noisy to rank well.',
        },
        {
          type: 'stats',
          cols: 4,
          items: [
            { label: 'Prediction horizon', value: '3 days', sub: 'the training target', tone: 'navy' },
            { label: 'Universe floor', value: '$50M', sub: 'average market cap', tone: 'blue' },
            { label: 'Features, price only', value: '50', sub: 'per coin per day', tone: 'gold' },
            { label: 'Features, with news', value: '62', sub: 'adds 12 news features', tone: 'purple' },
          ],
        },
      ],
    },

    {
      number: '02',
      eyebrow: 'The target',
      title: 'A simple 3-class label',
      blocks: [
        {
          type: 'prose',
          body: 'Each coin-day gets a label from its own 3-day forward return. More than 5% up is "up". More than 5% down is "down". Anything in between is "flat". The same code also builds 1-day, 7-day and 14-day labels with 3%, 7% and 10% cut-offs, but the models train on the 3-day one.\nThe label itself is not relative to the market. The relative part comes from the features and from how the output is used: coins are ranked against each other each day, and each score is compared with its own last 30 days.',
        },
      ],
    },

    {
      number: '03',
      eyebrow: 'The features',
      title: 'Take Bitcoin out, then compare coins with each other',
      blocks: [
        {
          type: 'table',
          headers: [
            { label: 'Family', align: 'left' },
            { label: 'What it measures', align: 'left' },
          ],
          rows: [
            [
              { value: 'Technical tables', bold: true },
              { value: 'Daily returns and risk, momentum, oscillators, volume trends and risk ratios, from the existing FE tables' },
            ],
            [
              { value: 'BTC residuals', bold: true },
              { value: 'Hourly prices for 250 coins are regressed on Bitcoin. What is left is the coin\'s own move. Eight features describe it: momentum, z-score, volatility regime, autocorrelation and a volume interaction' },
            ],
            [
              { value: 'Cross-coin ranks', bold: true },
              { value: 'Eight features that place a coin against the rest of the market: return and volatility ranks, breadth, advance and decline, dispersion, volume concentration' },
            ],
            [
              { value: 'Market mood', bold: true },
              { value: 'The Fear and Greed index' },
            ],
            [
              { value: 'News', bold: true },
              { value: 'Twelve daily sentiment, volume and event-flag features from the CryptoPrism news pipeline. Used only in the news-augmented variant' },
            ],
          ],
        },
        {
          type: 'prose',
          body: 'The news features come from my sibling project, the CryptoPrism news pipeline. It reads crypto news, scores it with FinBERT and writes one row per coin per day. This project only consumes those rows.',
          links: [{ text: 'CryptoPrism news pipeline', slug: 'cryptoprism-news-fetcher' }],
        },
      ],
    },

    {
      number: '04',
      eyebrow: 'The models',
      title: 'One tree model in three shapes',
      blocks: [
        {
          type: 'table',
          headers: [
            { label: 'Model', align: 'left' },
            { label: 'Inputs', align: 'left' },
            { label: 'Training window', align: 'left' },
          ],
          rows: [
            [
              { value: 'LightGBM price only', bold: true },
              { value: '50 price, residual and cross-coin features' },
              { value: 'Rolling 2 years' },
            ],
            [
              { value: 'LightGBM news augmented', bold: true },
              { value: 'The same 50 plus 12 news features' },
              { value: 'From October 2025, when news data starts' },
            ],
            [
              { value: 'LightGBM with embeddings', bold: true },
              { value: 'About 110 features, including LSTM and TCN embeddings, news events and moon phase' },
              { value: 'Retrained weekly' },
            ],
          ],
        },
        {
          type: 'prose',
          heading: 'The neural nets are feature makers, not voters',
          body: 'Two small neural nets turn price history into short number vectors that LightGBM can use. An LSTM reads 30 days of daily data and outputs 12 numbers. A TCN, a convolutional net for sequences, reads 168 hours of hourly data and outputs 16 numbers. Both were trained on a local GPU and never retrained on a schedule.\nThe live hourly inference job sets both embeddings to empty. So they shape the model during training but add nothing at prediction time. That mismatch is a known flaw, not a feature.',
        },
        {
          type: 'prose',
          heading: 'A rule-based regime detector',
          body: 'A composite score combines Bitcoin momentum, volatility, the Fear and Greed index and market breadth. If volatility is more than twice its normal level, the state is "high volatility". Otherwise a score above 0.15 is "bull trend", below minus 0.15 is "bear trend", and the rest is "range bound". The state gates trade direction and position size.\nI picked this detector by replaying the paper bot\'s real trades through 8 different regime methods. The older architecture report describes a hidden Markov model. The code that runs is the simple rule set.',
        },
      ],
    },

    {
      number: '05',
      eyebrow: 'Daily operation',
      title: 'What runs and when',
      blocks: [
        {
          type: 'flow',
          title: 'Daily and weekly jobs',
          rows: [
            [
              { label: 'FE tables', sublabel: 'technical features', tone: 'navy' },
              { label: 'News features', sublabel: 'from the news pipeline', tone: 'blue' },
              { label: 'LightGBM', sublabel: '01:00 UTC daily', tone: 'gold' },
              { label: 'ML_SIGNALS', sublabel: 'z-scored ranking', tone: 'green' },
            ],
            [
              { label: 'Labels', sublabel: 'Sunday 02:00 UTC', tone: 'light' },
              { label: 'Retrain', sublabel: 'news model and embedding model', tone: 'purple' },
              { label: 'Model registry', sublabel: 'active model', tone: 'light' },
            ],
          ],
        },
        {
          type: 'prose',
          body: 'Each day at 01:00 UTC a GitHub Actions job loads the active model, scores every coin in the universe and writes ML_SIGNALS. Each score is turned into a z-score against that coin\'s last 30 days. Above 1.5 is a buy signal and below minus 1.5 is a sell. Every Sunday at 02:00 UTC the job rebuilds labels and retrains the news-augmented LightGBM and the embedding model. A separate hourly job writes regime-gated scores to ML_SIGNALS_V2.\nThe daily job was still succeeding in early December 2026. Nothing live reads its output.',
        },
      ],
    },

    {
      number: '06',
      eyebrow: 'Results',
      title: 'A good test window, then honest backtests that lost',
      blocks: [
        {
          type: 'prose',
          body: 'IC, the information coefficient, measures how well the model\'s ranking matches what actually happened. Zero means random. The best documented result is from the price-only model on a single 14-day test window, with no trading costs.',
        },
        {
          type: 'stats',
          cols: 4,
          items: [
            { label: 'Validation IC, 3-day', value: '0.13', sub: 'price only, 21-day window', tone: 'blue' },
            { label: 'Test IC, 3-day', value: '0.11', sub: 'price only, 14-day window', tone: 'green' },
            { label: 'Test accuracy', value: '61%', sub: 'same 14-day window', tone: 'gold' },
            { label: 'Test max drawdown', value: '-3%', sub: 'no costs', tone: 'red' },
          ],
        },
        {
          type: 'callout',
          tone: 'gold',
          title: 'Read the Sharpe with care',
          body: 'The same test window shows a Sharpe ratio of about 7.7. It uses 14 days of returns scaled to a year and assumes no fees or slippage. It says the window was good, not that the strategy is.',
        },
        {
          type: 'prose',
          heading: 'Did news help?',
          body: 'Not clearly. The repo has no same-window comparison of the two variants. The first news-augmented model, trained in February 2026 on under four months of news, had a test IC of about 0.01. The strong number above came from the price-only model.',
        },
        {
          type: 'prose',
          heading: 'The clean backtests',
          body: 'The real test was a rolling backtest that retrains the news-augmented model every week and trades only the following unseen week. Over Q1 2026, with 13 retrains, it lost 12.7%. Bitcoin fell about 25% over the same period, so it lost less than holding Bitcoin, but it still lost. Weekly validation IC swung from about minus 0.07 to 0.12. In April 2026 the same setup ended roughly flat.\nThose backtests, and the bot that traded these signals, are written up on the Trishula paper-trading bot page.',
          links: [{ text: 'Trishula paper-trading bot', slug: 'trishula-paper-trading' }],
        },
        {
          type: 'callout',
          tone: 'red',
          title: 'What I take from it',
          body: 'A short test window can look excellent and still not hold up week after week. The rolling backtest is the number I trust, and it says this model is not ready to trade.',
        },
      ],
    },

    {
      number: '07',
      eyebrow: 'Stack',
      title: 'Tools',
      blocks: [
        {
          type: 'tags',
          items: [
            { label: 'Python', tone: 'navy' },
            { label: 'LightGBM', tone: 'green' },
            { label: 'PyTorch', tone: 'purple' },
            { label: 'scikit-learn' },
            { label: 'PostgreSQL', tone: 'blue' },
            { label: 'GitHub Actions', tone: 'gold' },
          ],
        },
      ],
    },
  ],
};

export const cryptoprismReturnModelsRelated: RelatedProject[] = [
  {
    slug: 'cryptoprism-news-fetcher',
    why: 'The news pipeline writes the daily per-coin news features that the news-augmented model trains on.',
  },
  {
    slug: 'trishula-paper-trading',
    why: 'The paper-trading bot traded these signals on testnet, and its backtests retrain this LightGBM model.',
  },
];
