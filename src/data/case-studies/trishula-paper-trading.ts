import type { CaseStudyContent } from './types';

export const trishulaPaperTrading: CaseStudyContent = {
  slug: 'trishula-paper-trading',
  cluster: 'A',
  archetype: 'Founder-Operator',
  oneLineTagline:
    'A long/short bot on the Binance futures testnet that I paper traded for about two weeks, tested out of sample, and stopped because it did not beat holding BTC.',
  sourceFile: '',

  leadershipLens: {
    call: 'Test the model with paper money on a futures testnet and with weekly retrain backtests, instead of trusting one good backtest or putting real money in.',
    bet: 'If ranking coins by expected 3-day return had real signal, a market neutral book of 15 longs and 15 shorts should make money in up and down markets.',
    tradeoff: 'Kept it on testnet at 1x leverage. That gave up any chance of real profit in exchange for a cheap, honest test.',
    outcome: 'It did not beat the simple baseline. Testnet lost about 0.8% while BTC rose about 7%. The clean Q1 2026 backtest lost about 13%. I stopped the bot in late April 2026 and kept it paper only.',
    coordinated: 'Solo build. A Telegram report after each cycle kept the daily record in plain view.',
    nextStep: 'Paper only and dormant. Any restart has to first beat holding BTC in a rolling backtest the model never trained on.',
  },

  exhibit: {
    title: 'One trading cycle',
    stages: [
      { label: 'Signals in', note: 'Read the latest coin scores from the CryptoPrism return-ranking models.' },
      { label: 'Regime gate', note: 'A market regime check can block longs or shorts, or shrink their size.' },
      { label: 'Positions', note: 'Long the top 15 and short the bottom 15 on USDC pairs, 1x leverage.' },
      { label: 'Exits', note: 'Close at +4.5% take profit, at an 8% stop loss, or after 3 days.' },
      { label: 'Log and report', note: 'Write every trade to a table and post a Telegram report.' },
    ],
    checksTitle: 'The bar it had to clear',
    checks: [
      { label: 'Testnet return beats holding BTC', verdict: 'no', state: 'fail' },
      { label: 'Q1 2026 rolling backtest makes money', verdict: 'no', state: 'fail' },
      { label: 'Q1 2026 rolling backtest loses less than BTC', verdict: 'yes', state: 'pass' },
      { label: 'The +14% Q4 2025 result is out of sample', verdict: 'no', state: 'fail' },
    ],
    caption: 'It did not clear the bar, so it stayed on paper.',
  },

  sections: [
    {
      number: '01',
      eyebrow: 'The bot',
      title: 'A long/short test of a ranking model',
      blocks: [
        {
          type: 'prose',
          body: 'Trishula was the trading half of my CryptoPrism research. The CryptoPrism return-ranking models score coins by expected 3-day return relative to the market. Trishula asked the simple question: if you trade those scores, do you make money?\nIt went long the 15 best scored coins and short the 15 worst, on Binance USDM futures in USDC pairs. Both legs used 1x leverage. Everything ran on the Binance testnet, so no real money was at risk.\nIt ran on my own machine with a Windows scheduled task. Binance blocks the IP addresses GitHub Actions runs from, so the cloud runs failed and I moved the bot local.',
          links: [{ text: 'CryptoPrism return-ranking models', slug: 'cryptoprism-return-models' }],
        },
        {
          type: 'stats',
          cols: 4,
          items: [
            { label: 'Positions', value: '15 + 15', sub: 'long and short' },
            { label: 'Leverage', value: '1x', sub: 'both legs' },
            { label: 'Hold', value: '3 days', sub: 'matches the 3-day target' },
            { label: 'Trading pairs', value: '25', sub: 'USDC futures, testnet' },
          ],
        },
        {
          type: 'callout',
          tone: 'gold',
          title: 'Status',
          body: 'Paper only. It paper traded from April 10 to April 27, 2026 and has been dormant since.',
        },
      ],
    },
    {
      number: '02',
      eyebrow: 'How it works',
      title: 'One cycle, start to finish',
      blocks: [
        {
          type: 'flow',
          title: 'Trading cycle',
          rows: [
            [
              { label: 'Signals in', sublabel: 'latest coin scores', tone: 'navy' },
              { label: 'Regime gate', sublabel: 'block or shrink a side', tone: 'blue' },
              { label: 'Positions', sublabel: '15 long, 15 short', tone: 'gold' },
              { label: 'Exits', sublabel: 'take profit, stop, 3 days', tone: 'purple' },
              { label: 'Log and report', sublabel: 'trade table, Telegram', tone: 'green' },
            ],
          ],
        },
        {
          type: 'prose',
          body: 'Each cycle first syncs its trade table with the exchange, so testnet resets do not leave ghost positions. Then a regime check looks at the market. It can allow both sides, block one, or scale position size up or down.\nNew longs need a score above a small floor. New shorts need a score below zero. About 95% of each side is deployed. A position closes at +4.5% take profit, at an 8% stop loss, or when it reaches 3 days.',
        },
        {
          type: 'table',
          headers: [
            { label: 'Setting', align: 'left' },
            { label: 'Value', align: 'right' },
          ],
          rows: [
            [{ value: 'Longs / shorts' }, { value: '15 / 15', mono: true }],
            [{ value: 'Deployed per side' }, { value: '95%', mono: true }],
            [{ value: 'Leverage' }, { value: '1x', mono: true }],
            [{ value: 'Take profit' }, { value: '+4.5%', mono: true }],
            [{ value: 'Stop loss' }, { value: '8%', mono: true }],
            [{ value: 'Maximum hold' }, { value: '3 days', mono: true }],
            [{ value: 'Exchange' }, { value: 'Binance USDM futures testnet', mono: true }],
          ],
        },
      ],
    },
    {
      number: '03',
      eyebrow: 'Paper trading',
      title: 'Two weeks on testnet',
      blocks: [
        {
          type: 'stats',
          cols: 4,
          items: [
            { label: 'Testnet return', value: '-0.8%', sub: 'Apr 10 to 24, 2026', tone: 'red' },
            { label: 'BTC, same days', value: '+7%', sub: 'buy and hold', tone: 'green' },
            { label: 'Trades', value: '186', sub: 'including open ones' },
            { label: 'Win rate', value: '39%', sub: 'closed trades' },
          ],
        },
        {
          type: 'prose',
          body: 'Over about two weeks the book lost about $40, or 0.8%. BTC rose about 7% over the same days. A market neutral book does not have to beat BTC in a rally, but it does have to make money, and this one did not.\nThe two legs told different stories. Longs made about $107. Shorts lost about $147. Even long only, the book would have made about 4%, still behind BTC.',
        },
        {
          type: 'callout',
          tone: 'blue',
          title: 'Testnet noise',
          body: 'Of 166 closed trades, 41 were noise: testnet account resets, migrations and emergency closes. A testnet is good for checking the plumbing. It is a weak judge of the strategy, which is why the backtests below matter more.',
        },
      ],
    },
    {
      number: '04',
      eyebrow: 'Backtests',
      title: 'In sample versus out of sample',
      blocks: [
        {
          type: 'prose',
          body: 'I ran the same long/short rules in backtests on $5,000 of simulated capital. The honest version is a rolling test: retrain the model each Sunday on data up to that day, then trade the next week it has never seen. That mirrors how the live weekly retrain works.',
        },
        {
          type: 'table',
          headers: [
            { label: 'Backtest', align: 'left' },
            { label: 'Type', align: 'left' },
            { label: 'Return', align: 'right' },
            { label: 'BTC', align: 'right' },
          ],
          rows: [
            [
              { value: 'Q1 2026, 13 weekly retrains', bold: true },
              { value: 'Out of sample' },
              { value: '-13%', mono: true, tone: 'red' },
              { value: '-25%', mono: true, tone: 'red' },
            ],
            [
              { value: 'April 2026, 3 weekly retrains' },
              { value: 'Out of sample' },
              { value: 'about 0%', mono: true },
              { value: '+17%', mono: true, tone: 'green' },
            ],
            [
              { value: 'Q4 2025 walk-forward' },
              { value: 'In sample' },
              { value: '+14%', mono: true, tone: 'gold' },
              { value: '-26%', mono: true, tone: 'red' },
            ],
          ],
        },
        {
          type: 'prose',
          body: 'Q1 2026 lost about 13% while BTC fell about 25%. It lost less than BTC, but it still lost money, with a worst drawdown of about 21% over 533 trades. April 2026 was roughly flat while BTC rose about 17%.\nThe legs also flipped. In Q1 the shorts made money and the longs lost it. In April it was the other way round. A real edge should not change sides like that.',
        },
        {
          type: 'callout',
          tone: 'red',
          title: 'Why the +14% does not count',
          body: 'The Q4 2025 test used a saved model whose training data started in October 2025, so it was graded on days it had already learned from. The Q4 backtest report linked on this page calls the run out of sample. It is not.',
        },
        {
          type: 'prose',
          body: 'The backtest scripts do not charge trading fees, and they use a trailing stop that the testnet bot did not have. Both differences make the backtests, if anything, kinder than real trading would be.',
        },
      ],
    },
    {
      number: '05',
      eyebrow: 'The decision',
      title: 'Stopping a strategy that did not beat the baseline',
      blocks: [
        {
          type: 'prose',
          body: 'The simplest baseline was to hold BTC. On testnet the bot trailed it by about 8 points. In the clean April backtest it trailed by about 17 points. In Q1 it lost less than BTC, but losing 13% is not a product.\nThe one strong number, +14% in Q4 2025, came from an in-sample test. Once I removed that, nothing in the evidence said the strategy worked. So I stopped the bot in late April 2026 and left it paper only.',
        },
        {
          type: 'prose',
          heading: 'What the replays were still good for',
          body: 'Before stopping, I replayed the recorded trades under 8 regime rules, from no filter to long only. That replay is how the regime detector used by the ranking models was chosen. The bot failed, but its trade log still fed back into the model work.',
        },
      ],
    },
    {
      number: '06',
      eyebrow: 'Lessons',
      title: 'What an evaluation-minded engineer takes from it',
      blocks: [
        {
          type: 'prose',
          heading: 'Check what the model trained on before you trust a score',
          body: 'The best looking result in the project was in sample. The fix was simple: list the training dates next to the test dates. The same habit applies to grading any model.',
        },
        {
          type: 'prose',
          heading: 'Compare to the simplest baseline',
          body: 'A Sharpe ratio or win rate on its own hides a lot. Putting the bot next to plain buy and hold BTC, over the same days, made the answer clear in one line.',
        },
        {
          type: 'prose',
          heading: 'Test the way it will run',
          body: 'The rolling weekly retrain backtest copied the live retrain schedule. It gave a far worse and far more honest answer than the single walk-forward run.',
        },
        {
          type: 'prose',
          heading: 'Paper first, and be willing to stop',
          body: 'Two weeks on testnet at 1x cost nothing and found the weak short leg fast. Stopping was cheap because no real money ever went in.',
        },
      ],
    },
    {
      number: '07',
      eyebrow: 'Context',
      title: 'Where it sits in the system',
      blocks: [
        {
          type: 'prose',
          body: 'The CryptoPrism news pipeline collects crypto news and turns it into daily per-coin features. The CryptoPrism return-ranking models use those features, plus price features, to score coins. Trishula traded those scores and its backtests retrained the same LightGBM model.\nAn earlier prototype, the Sentiment Backtest Engine, tested simple news sentiment strategies in a separate repo before any of this was built.',
          links: [
            { text: 'CryptoPrism news pipeline', slug: 'cryptoprism-news-fetcher' },
            { text: 'CryptoPrism return-ranking models', slug: 'cryptoprism-return-models' },
            { text: 'Sentiment Backtest Engine', slug: 'cryptoprism-news-backtest' },
          ],
        },
        {
          type: 'tags',
          items: [
            { label: 'Python', tone: 'navy' },
            { label: 'ccxt', tone: 'blue' },
            { label: 'Binance futures testnet', tone: 'gold' },
            { label: 'LightGBM', tone: 'green' },
            { label: 'PostgreSQL' },
            { label: 'Telegram' },
            { label: 'Windows Task Scheduler' },
          ],
        },
      ],
    },
  ],
};

export const trishulaPaperTradingRelated = [
  {
    slug: 'cryptoprism-return-models',
    why: 'Trishula traded the coin scores these models produce, and its backtests retrained the same LightGBM model.',
  },
  {
    slug: 'cryptoprism-news-fetcher',
    why: 'This pipeline makes the daily news features that feed the scores Trishula traded.',
  },
  {
    slug: 'cryptoprism-news-backtest',
    why: 'An earlier, separate prototype that backtested simple news sentiment strategies before Trishula was built.',
  },
];
