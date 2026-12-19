// Finance course: industry map → accounting → markets → valuation → deals → macro → interviews.
window.COURSE_FIN = {
  id: "fin", name: "Finance", short: "Markets", color: "#7BC74D", dark: "#3E8E1F", soft: "#E6F6D9", icon: "📈",
  units: [
    { t: "Who does what", d: "The finance industry map", lessons: [
      { t: "Sell side vs buy side", teach: [
        ["Two sides of the street", "<b>Sell side</b> creates and sells financial products & advice: investment banks (advisory, underwriting, trading, research).<br><b>Buy side</b> invests money: asset managers, hedge funds, private equity, pensions, insurers, sovereign wealth funds."],
        ["Bank tiers", "<b>Bulge bracket</b>: Goldman Sachs, Morgan Stanley, JPMorgan, BofA, Citi.<br><b>Elite boutiques</b>: Evercore, Lazard, Centerview, PJT, Moelis (advisory only).<br><b>Middle market</b>: Jefferies, Houlihan Lokey, William Blair…"]],
        q: [
          ["mc", "Which of these is buy side?", ["Equity research at a bank", "A pension fund", "An M&A advisory team"], 1, "Pension funds invest capital → buy side."],
          ["mc", "An elite boutique typically does NOT offer…", ["M&A advice", "Restructuring advice", "Lending and trading"], 2, "Boutiques are advisory-only; no balance sheet."],
          ["tf", "Hedge funds are sell-side institutions.", false, "Hedge funds manage capital → buy side."],
          ["match", "Match the firm type", [["Goldman Sachs", "Bulge bracket"], ["Evercore", "Elite boutique"], ["BlackRock", "Asset manager"], ["Blackstone", "Private equity"]]],
          ["mc", "Who mainly reads sell-side research?", ["Retail savers only", "Buy-side investors", "Central banks"], 1, "Research serves institutional clients, e.g. fund managers."]
        ] },
      { t: "Inside an investment bank", teach: [
        ["IBD = advisory + capital raising", "<b>Coverage</b> groups own client relationships by industry (TMT, FIG, Healthcare, Industrials, Energy).<br><b>Product</b> groups execute: M&A, ECM (equity), DCM (bonds), Leveraged Finance, Restructuring."],
        ["Markets & the ladder", "<b>Sales & Trading</b>: Equities and FICC (fixed income, currencies, commodities).<br><b>Research</b>: analysts publish ratings & targets.<br>Ladder: Analyst → Associate → VP → Director → MD.<br>Front office earns revenue; middle (risk, compliance) and back office (operations) support."]],
        q: [
          ["mc", "A team that helps a company issue new shares is…", ["DCM", "ECM", "FIG"], 1, "ECM = equity capital markets."],
          ["mc", "FIG stands for…", ["Fixed Income Group", "Financial Institutions Group", "Foreign Investment Group"], 1, "FIG covers banks, insurers, asset managers."],
          ["mc", "FICC trading covers…", ["Fixed income, currencies & commodities", "Futures & index contracts", "Financial institutions"], 0, "The non-equity side of Markets."],
          ["tf", "Risk management is a middle-office function.", true, "Middle office: risk, compliance, treasury."],
          ["mc", "Who manages the day-to-day deal model as a junior?", ["MD", "Analyst", "Compliance officer"], 1, "Analysts build models and decks; associates check them."]
        ] },
      { t: "The buy side", teach: [
        ["Public markets investors", "<b>Asset managers</b>: long-only, run vs a benchmark, fee ~0.1–1% of AUM.<br><b>Hedge funds</b>: chase absolute returns; long/short, global macro, quant, event-driven; classic '2 and 20' fees."],
        ["Private markets", "<b>Private equity</b>: buys whole companies with debt (LBOs), holds 3–7 yrs, earns carry (~20% of profits).<br><b>Venture capital</b>: minority stakes in startups; returns follow a power law.<br><b>Growth equity</b> sits in between."]],
        q: [
          ["mc", "'2 and 20' means…", ["2% management fee, 20% of profits", "2 years lock-up, 20% leverage", "2% of profits, 20% fee"], 0, "Classic hedge fund / PE fee structure."],
          ["mc", "Which strategy bets on interest rates, FX and macro trends?", ["Event-driven", "Global macro", "Merger arbitrage"], 1, "Global macro trades big-picture views."],
          ["tf", "VC returns are usually driven by a few huge winners.", true, "Power-law distribution."],
          ["mc", "A PE fund's 'carry' is…", ["Interest on debt", "Its share of investment profits", "The cost of holding inventory"], 1, "Carried interest ≈ 20% of profits above a hurdle."],
          ["match", "Match the strategy", [["Long-only", "Asset manager"], ["LBO", "Private equity"], ["Seed round", "Venture capital"], ["Long/short", "Hedge fund"]]]
        ] }
    ] },
    { t: "Accounting essentials", d: "The 3 statements and how they link", lessons: [
      { t: "The income statement", teach: [
        ["Top to bottom", "Revenue − COGS = <b>Gross profit</b><br>− Operating expenses (SG&A, R&D) = <b>EBIT</b> (operating profit)<br>− Interest = EBT − Tax = <b>Net income</b>"],
        ["EBITDA & EPS", "<b>EBITDA</b> = EBIT + depreciation & amortisation: a rough proxy for operating cash profit.<br><b>EPS</b> = Net income ÷ diluted shares.<br>Accrual accounting: revenue is recorded when <i>earned</i>, not when cash arrives."]],
        q: [
          ["mc", "Revenue 100, COGS 60, SG&A 20. EBIT = ?", ["40", "20", "80"], 1, "100 − 60 − 20 = 20."],
          ["mc", "EBIT 20, D&A 5. EBITDA = ?", ["15", "25", "20"], 1, "EBITDA = EBIT + D&A."],
          ["tf", "Under accrual accounting, a sale on credit shows up as revenue before cash is received.", true, "It's booked as revenue and accounts receivable."],
          ["mc", "Net income 50, diluted shares 25. EPS = ?", ["2.0", "0.5", "75"], 0, "50 ÷ 25 = 2."],
          ["mc", "Which item sits BELOW EBIT?", ["R&D", "Interest expense", "COGS"], 1, "Interest is a financing cost, after operating profit."]
        ] },
      { t: "The balance sheet", teach: [
        ["Assets = Liabilities + Equity", "<b>Assets</b>: cash, accounts receivable, inventory, PP&E, goodwill, intangibles.<br><b>Liabilities</b>: accounts payable, accrued expenses, deferred revenue, debt.<br><b>Equity</b>: share capital + retained earnings."],
        ["Working capital", "Operating working capital ≈ (AR + inventory) − (AP + deferred revenue).<br>When it <b>rises</b>, cash is tied up → cash flow falls."]],
        q: [
          ["mc", "Customers pay upfront for a 1-year subscription. That cash creates…", ["Accounts receivable", "Deferred revenue", "Retained earnings"], 1, "It's a liability until the service is delivered."],
          ["tf", "Goodwill is an asset.", true, "Created when an acquirer pays above the fair value of net identifiable assets."],
          ["mc", "Retained earnings grow by…", ["Revenue", "Net income minus dividends", "Cash from financing"], 1, "RE accumulates profits not paid out."],
          ["mc", "Assets 500, liabilities 300. Equity = ?", ["800", "200", "300"], 1, "A = L + E → E = 200."],
          ["mc", "Inventory rises by 10. Operating cash flow…", ["rises 10", "falls 10", "is unchanged"], 1, "Cash was spent building inventory."]
        ] },
      { t: "Cash flow & linking", teach: [
        ["Cash flow statement", "<b>CFO</b>: Net income + non-cash items (D&A, stock comp) − increases in working capital.<br><b>CFI</b>: capex, acquisitions, asset sales.<br><b>CFF</b>: debt issued/repaid, equity issued, dividends, buybacks."],
        ["The classic: depreciation +10 (25% tax)", "IS: EBIT −10, tax −2.5 → <b>NI −7.5</b><br>CFS: NI −7.5 + D&A 10 → <b>cash +2.5</b><br>BS: PP&E −10, cash +2.5 → assets −7.5 = equity (RE) −7.5 ✓"]],
        q: [
          ["mc", "Depreciation rises by 10, tax rate 25%. Cash…", ["falls 7.5", "rises 2.5", "falls 10"], 1, "Tax shield: 10 × 25% = 2.5 more cash."],
          ["mc", "Buying a factory for cash appears in…", ["CFO", "CFI", "CFF"], 1, "Capex → investing."],
          ["mc", "Paying a dividend appears in…", ["CFO", "CFI", "CFF"], 2, "Returns to shareholders → financing."],
          ["tf", "Stock-based compensation is added back in CFO.", true, "It's a non-cash expense."],
          ["mc", "Accounts receivable rises 20. Effect on CFO?", ["−20", "+20", "0"], 0, "Sales booked but cash not yet collected."],
          ["mc", "Which statement links the income statement to the balance sheet most directly?", ["Retained earnings via net income", "Revenue via goodwill", "Capex via EPS"], 0, "NI flows into retained earnings (and starts the CFS)."]
        ] }
    ] },
    { t: "Markets 101", d: "Equities, bonds, FX, commodities, derivatives", lessons: [
      { t: "Equities & indices", teach: [
        ["Shares & market cap", "A share = ownership. <b>Market cap</b> = price × shares outstanding.<br>Returns = price change + dividends. Buybacks reduce share count."],
        ["Indices & jargon", "<b>S&P 500</b> US large caps (cap-weighted) · <b>Nasdaq-100</b> tech-heavy · <b>Dow</b> 30 stocks, price-weighted · <b>FTSE 100</b> · <b>Euro Stoxx 50</b> · <b>Nikkei 225</b><br>Correction = −10%; bear market = −20% from peak.<br><b>VIX</b> = implied volatility of S&P options ('fear gauge')."]],
        q: [
          ["mc", "Price $50, 2bn shares. Market cap = ?", ["$100bn", "$25bn", "$52bn"], 0, "50 × 2bn."],
          ["mc", "Which index is price-weighted?", ["S&P 500", "Dow Jones Industrial Average", "FTSE 100"], 1, "High-priced stocks move the Dow more."],
          ["mc", "A fall of 20% from the peak is called…", ["a correction", "a bear market", "a crash"], 1, "−10% correction, −20% bear market."],
          ["tf", "A rising VIX usually means investors expect more volatility.", true, "Higher implied vol = more fear."],
          ["match", "Match the index to the market", [["FTSE 100", "UK"], ["Nikkei 225", "Japan"], ["Euro Stoxx 50", "Eurozone"], ["Nasdaq-100", "US tech"]]]
        ] },
      { t: "Bonds & rates", teach: [
        ["Price ⟷ yield", "Bond prices and yields move <b>inversely</b>. Yield to maturity (YTM) = total annual return if held to maturity.<br><b>Duration</b> ≈ % price change for a 1% move in yield. Longer bonds = more rate risk."],
        ["Credit & the curve", "<b>Credit spread</b> = extra yield over government bonds for default risk.<br>Investment grade = BBB− and above; below = high yield ('junk').<br>An <b>inverted curve</b> (2y yield > 10y) has often preceded US recessions."]],
        q: [
          ["mc", "Yields rise. Existing bond prices…", ["rise", "fall", "don't change"], 1, "New bonds pay more, so old ones must get cheaper."],
          ["mc", "A bond has duration 7. Yields rise 1%. Price changes roughly…", ["−1%", "−7%", "+7%"], 1, "≈ −duration × Δyield."],
          ["mc", "Which is the lowest investment-grade rating (S&P scale)?", ["BB+", "BBB−", "A−"], 1, "BB+ and below = high yield."],
          ["tf", "Credit spreads usually widen when investors fear recession.", true, "Higher default risk → more compensation demanded."],
          ["mc", "'2s10s inverted' means…", ["2y yield above 10y yield", "10y yield above 2y", "Both yields at 2–10%"], 0, "Short rates above long rates."],
          ["match", "Government bonds", [["Treasuries", "US"], ["Gilts", "UK"], ["Bunds", "Germany"], ["JGBs", "Japan"]]]
        ] },
      { t: "FX & commodities", teach: [
        ["Reading FX quotes", "<b>EUR/USD = 1.10</b> means 1 euro costs 1.10 dollars (EUR is the base).<br>Higher interest rates tend to attract capital → stronger currency.<br>Safe havens in a panic: USD, JPY, CHF, gold."],
        ["Commodities", "<b>Brent</b> (global benchmark) vs <b>WTI</b> (US) oil. OPEC+ manages supply.<br><b>Gold</b> tends to do well when real yields fall. <b>Copper</b> is a global-growth barometer ('Dr Copper')."]],
        q: [
          ["mc", "EUR/USD moves from 1.10 to 1.05. The euro has…", ["strengthened", "weakened", "stayed flat"], 1, "Each euro buys fewer dollars."],
          ["mc", "Which is NOT usually a safe-haven currency?", ["CHF", "JPY", "TRY"], 2, "Turkish lira is an EM currency."],
          ["tf", "Brent is the main global oil price benchmark.", true, "WTI is the US benchmark."],
          ["mc", "Real yields fall sharply. Gold typically…", ["rises", "falls", "is unaffected"], 0, "Lower opportunity cost of holding a zero-yield asset."],
          ["mc", "A central bank surprises with a rate hike. Its currency most likely…", ["weakens", "strengthens"], 1, "Higher yields attract inflows."]
        ] },
      { t: "Derivatives basics", teach: [
        ["Futures & options", "<b>Future</b>: obligation to buy/sell at a set price on a date; margined daily.<br><b>Call</b> = right to buy · <b>Put</b> = right to sell · you pay a <b>premium</b> · <b>strike</b> = exercise price."],
        ["Swaps & uses", "<b>Interest rate swap</b>: exchange fixed for floating payments.<br>Derivatives are used to <b>hedge</b> (reduce risk) or <b>speculate</b> (take risk with leverage)."]],
        q: [
          ["mc", "Max loss when buying a call option?", ["Unlimited", "The premium paid", "The strike price"], 1, "You can only lose what you paid."],
          ["mc", "You expect a stock to fall. Which option do you buy?", ["Call", "Put"], 1, "A put gains as price falls."],
          ["tf", "A futures contract is a right, not an obligation.", false, "Futures are obligations; options are rights."],
          ["mc", "A company with floating-rate debt fears rising rates. It could…", ["Pay fixed in a swap", "Receive fixed in a swap", "Buy a call on its stock"], 0, "Pay fixed / receive floating locks in its cost."],
          ["match", "Match the term", [["Strike", "Exercise price"], ["Premium", "Option price"], ["Margin", "Collateral posted"], ["Hedge", "Reduce risk"]]]
        ] }
    ] },
    { t: "Valuation", d: "EV, multiples, DCF", lessons: [
      { t: "Enterprise vs equity value", teach: [
        ["The bridge", "<b>Equity value</b> = share price × diluted shares.<br><b>Enterprise value</b> = equity value + debt + preferred + minority interest − cash.<br>EV = value of the core business to <i>all</i> capital providers."],
        ["Match numerator & denominator", "EV pairs with metrics before interest: <b>EV/EBITDA, EV/EBIT, EV/Revenue</b>.<br>Equity value pairs with metrics after interest: <b>P/E</b>, P/B."]],
        q: [
          ["mc", "Equity value 800, debt 300, cash 100. EV = ?", ["1,000", "1,200", "600"], 0, "800 + 300 − 100."],
          ["mc", "A company raises 100 of debt and keeps it as cash. EV…", ["rises 100", "falls 100", "is unchanged"], 2, "+100 debt, −100 net cash: no change."],
          ["mc", "Which multiple is consistent?", ["EV / Net income", "Equity value / EBITDA", "EV / EBITDA"], 2, "EBITDA is pre-interest → pairs with EV."],
          ["tf", "Cash is subtracted from EV because an acquirer could use it to pay down the cost.", true, "Non-operating cash isn't part of the core business."],
          ["mc", "Why use diluted shares?", ["To include options & convertibles that could become shares", "To exclude buybacks", "Because regulators require it"], 0, "Treasury stock method captures dilution."]
        ] },
      { t: "Multiples & comps", teach: [
        ["Relative valuation", "<b>Trading comps</b>: value vs similar listed peers (EV/EBITDA, P/E…).<br><b>Precedent transactions</b>: value vs prices paid in past deals: usually higher, because they include a <b>control premium</b>."],
        ["Pick the right multiple", "Unprofitable growth/SaaS → EV/Revenue · Banks → P/E & P/B (debt is their raw material) · REITs → P/FFO · Industrials → EV/EBITDA<br>The <b>football field</b> chart compares ranges across methods."]],
        q: [
          ["mc", "Precedent transactions are usually higher than trading comps because…", ["of the control premium", "old deals were overpriced", "they ignore debt"], 0, "Buyers pay extra for control."],
          ["mc", "Best multiple for valuing a bank?", ["EV/EBITDA", "P/B or P/E", "EV/Revenue"], 1, "For banks, debt is operating, so EV metrics don't work."],
          ["mc", "Peer EV/EBITDA is 10×. Target EBITDA 50, net debt 100. Equity value?", ["500", "400", "600"], 1, "EV 500 − net debt 100 = 400."],
          ["tf", "EV/Revenue is common for high-growth companies with negative earnings.", true, "P/E is meaningless with negative earnings."],
          ["match", "Industry → common metric", [["SaaS", "EV/Revenue"], ["Bank", "P/B"], ["REIT", "P/FFO"], ["Manufacturer", "EV/EBITDA"]]]
        ] },
      { t: "The DCF", teach: [
        ["Free cash flow", "<b>UFCF</b> = EBIT × (1 − tax) + D&A − capex − Δ working capital.<br>Project ~5–10 years, discount at <b>WACC</b>, add terminal value → enterprise value."],
        ["WACC & terminal value", "WACC = E/V × Re + D/V × Rd × (1 − t). <b>CAPM</b>: Re = risk-free + β × equity risk premium.<br><b>Gordon growth TV</b> = FCF<sub>n+1</sub> ÷ (WACC − g), or an exit multiple. TV is often 60–80% of the value."]],
        q: [
          ["mc", "EBIT 100, tax 25%, D&A 20, capex 30, ΔNWC 10. UFCF = ?", ["55", "75", "65"], 0, "75 + 20 − 30 − 10 = 55."],
          ["mc", "Risk-free 4%, beta 1.5, ERP 5%. Cost of equity?", ["11.5%", "9%", "7.5%"], 0, "4% + 1.5 × 5%."],
          ["mc", "Next year FCF 100, WACC 10%, g 2%. Terminal value?", ["1,000", "1,250", "833"], 1, "100 / (0.10 − 0.02)."],
          ["tf", "Raising WACC increases the DCF valuation.", false, "Higher discount rate → lower present value."],
          ["mc", "Why multiply Rd by (1 − t)?", ["Interest is tax-deductible", "Debt is riskier", "To convert to real terms"], 0, "The interest tax shield."],
          ["mc", "Which input usually drives most of the DCF value?", ["Year-1 capex", "Terminal value", "Tax rate"], 1, "Hence sensitivity tables on WACC & g."]
        ] }
    ] },
    { t: "Deals", d: "M&A, accretion/dilution, LBOs, IPOs", lessons: [
      { t: "The M&A process", teach: [
        ["A sell-side auction", "Teaser → NDA → <b>CIM</b> (info memo) → first-round <b>IOIs</b> → management presentations & data room → final bids → <b>SPA</b> signed → regulatory approvals → closing."],
        ["Buyers & logic", "<b>Strategic</b> buyers (corporates) can pay for <b>synergies</b>: cost (easier to achieve) and revenue.<br><b>Financial</b> buyers (PE) underwrite to an IRR.<br>Control premiums are often ~20–40% over the undisturbed price."]],
        q: [
          ["mc", "What does a buyer receive after signing an NDA?", ["The SPA", "The CIM", "The fairness opinion"], 1, "The confidential information memorandum."],
          ["mc", "Which synergies do investors usually trust more?", ["Revenue synergies", "Cost synergies"], 1, "Cost cuts are more controllable."],
          ["tf", "Strategic buyers can often pay more than PE because of synergies.", true, "Synergies justify a higher price."],
          ["mc", "Undisturbed price $40, offer $52. Premium?", ["30%", "12%", "23%"], 0, "12 / 40 = 30%."],
          ["mc", "A fairness opinion states…", ["the deal is fair from a financial point of view", "the deal is legal", "the price is the highest possible"], 0, "Delivered by a bank to the board."]
        ] },
      { t: "Accretion / dilution", teach: [
        ["The question", "Will the buyer's <b>EPS rise (accretive)</b> or <b>fall (dilutive)</b> after the deal?<br>Pro forma EPS = (buyer NI + target NI − lost interest/new interest + synergies) ÷ new share count."],
        ["Shortcuts", "<b>All-stock</b>: accretive if buyer P/E > P/E paid for the target.<br><b>Cash/debt</b>: accretive if the target's earnings yield (1/P/E) > after-tax cost of the cash or debt."]],
        q: [
          ["mc", "All-stock deal: buyer P/E 20×, target bought at 15×. EPS impact?", ["Accretive", "Dilutive", "Neutral"], 0, "Buying cheaper earnings with pricier stock."],
          ["mc", "Debt-funded: after-tax cost of debt 4%, target P/E 20× (yield 5%). Impact?", ["Accretive", "Dilutive"], 0, "5% earnings yield > 4% cost."],
          ["tf", "An accretive deal always creates value.", false, "EPS accretion ≠ value creation; overpaying can still destroy value."],
          ["mc", "Target bought at 40× earnings with cash costing 3% after tax. Impact?", ["Accretive", "Dilutive"], 1, "Earnings yield 1/40 = 2.5% < 3% cost of cash → dilutive."],
          ["mc", "Issuing more shares to fund the deal tends to…", ["increase dilution", "reduce dilution"], 0, "More shares in the denominator."]
        ] },
      { t: "LBOs", teach: [
        ["How PE makes money", "Buy with a lot of debt (often 50–70% of the price), then:<br>1) grow EBITDA, 2) pay down debt with cash flow, 3) exit at a higher multiple."],
        ["Returns rules of thumb", "<b>MOIC</b> = money out ÷ money in. 2× in 5 yrs ≈ 15% IRR · 3× in 5 yrs ≈ 25% IRR · 2× in 3 yrs ≈ 26%.<br>Good targets: stable cash flows, low capex, strong market position, cost-cutting room."]],
        q: [
          ["mc", "Equity in 100, equity out 200 after 5 years. IRR ≈ ?", ["10%", "15%", "25%"], 1, "2× in 5 years ≈ 14.9%."],
          ["mc", "Which is the WORST LBO candidate?", ["Stable software with recurring revenue", "Cyclical miner with heavy capex", "Mature consumer brand"], 1, "Volatile cash flows and capex can't service debt."],
          ["tf", "More leverage, all else equal, raises equity returns (and risk).", true, "Less equity in → higher return on equity if it works."],
          ["match", "Value creation levers", [["EBITDA growth", "Operational improvement"], ["Debt paydown", "Deleveraging"], ["Exit at higher multiple", "Multiple expansion"], ["Dividend recap", "Early return of cash"]]],
          ["mc", "3× MOIC over 5 years ≈ IRR?", ["15%", "25%", "35%"], 1, "3^(1/5) ≈ 1.246."]
        ] },
      { t: "Capital markets", teach: [
        ["IPOs", "Prospectus (S-1 in the US) → roadshow → <b>bookbuilding</b> (collect orders) → pricing → trading. The <b>greenshoe</b> lets banks sell up to 15% more shares to stabilise the price."],
        ["Debt markets", "<b>Investment-grade bonds</b> (DCM) priced as a spread over government bonds.<br><b>Leveraged finance</b>: leveraged loans (floating, secured) and high-yield bonds (fixed, usually unsecured) fund LBOs."]],
        q: [
          ["mc", "Collecting investor orders to set an IPO price is called…", ["bookbuilding", "underwriting spread", "greenshoe"], 0, "The book shows demand at each price."],
          ["mc", "The greenshoe option is typically up to…", ["5%", "15%", "50%"], 1, "Over-allotment of up to 15%."],
          ["tf", "Leveraged loans are usually floating-rate and secured.", true, "High-yield bonds are usually fixed and unsecured."],
          ["mc", "A new corporate bond priced at 'T+120' means…", ["120bp over Treasuries", "120 days to maturity", "1.20% coupon"], 0, "Spread over the benchmark."],
          ["mc", "Which team runs an IPO?", ["ECM", "DCM", "Restructuring"], 0, "Equity capital markets."]
        ] }
    ] },
    { t: "Macro & today's markets", d: "Central banks, data, geopolitics", lessons: [
      { t: "Central banks & inflation", teach: [
        ["Mandates", "<b>Fed</b>: dual mandate: maximum employment and stable prices (2% PCE inflation target).<br><b>ECB</b> and <b>BoE</b>: price stability, 2% targets.<br>The Fed's FOMC meets 8 times a year and publishes the 'dot plot'."],
        ["The toolkit", "Policy rate hikes tighten financial conditions. <b>QE</b>: buy bonds → lower long yields. <b>QT</b>: shrink the balance sheet. <b>Forward guidance</b> steers expectations.<br>Core inflation excludes food & energy."]],
        q: [
          ["mc", "The Fed's preferred inflation gauge is…", ["CPI", "PCE", "PPI"], 1, "Its 2% target is set in PCE terms."],
          ["mc", "QE typically…", ["raises long-term yields", "lowers long-term yields"], 1, "Central bank buying pushes bond prices up."],
          ["tf", "Core inflation excludes food and energy prices.", true, "They're volatile."],
          ["mc", "Inflation surprises higher. Short-dated yields likely…", ["rise", "fall"], 0, "Markets price more hikes / fewer cuts."],
          ["mc", "How many scheduled FOMC meetings per year?", ["4", "8", "12"], 1, "Roughly every six weeks."]
        ] },
      { t: "Reading the data", teach: [
        ["Big releases", "<b>Nonfarm payrolls</b> (US jobs, usually first Friday of the month) · <b>CPI</b> · <b>GDP</b> · <b>PMIs</b> (50 = line between expansion and contraction) · retail sales · earnings season (each quarter)."],
        ["Expectations matter", "Markets move on the <b>surprise vs consensus</b>, not the number itself. 'Good news is bad news' when strong data means higher rates for longer."]],
        q: [
          ["mc", "A PMI of 48 signals…", ["expansion", "contraction"], 1, "Below 50 = contraction."],
          ["mc", "Payrolls +250k vs +150k expected. Bond yields likely…", ["rise", "fall"], 0, "Strong labour market → fewer rate cuts priced."],
          ["tf", "Markets react to the difference between data and expectations.", true, "That's why consensus forecasts matter."],
          ["mc", "A common rule of thumb for a 'technical recession' is…", ["two quarters of negative GDP growth", "unemployment above 5%", "an inverted curve"], 0, "In the US, NBER officially dates recessions."],
          ["mc", "'Good news is bad news' refers to…", ["strong data raising rate expectations and hurting stocks", "bad earnings lifting prices", "fake news"], 0, "Higher rates lower valuations."]
        ] },
      { t: "Geopolitics → markets", teach: [
        ["Transmission channels", "<b>Energy</b>: Middle East tension → oil spikes (the Strait of Hormuz carries ~20% of world oil).<br><b>Sanctions</b>: Russia 2022 sent European gas prices soaring.<br><b>Tariffs</b>: raise import prices, hit supply chains and move currencies."],
        ["Risk-off playbook", "Flight to safety: Treasuries, USD, JPY, CHF, gold up; equities, EM and credit down.<br><b>Taiwan</b> = semiconductors (TSMC makes most leading-edge chips).<br>Fiscal shocks matter too: the UK's 2022 mini-budget triggered a gilt sell-off and the LDI crisis."]],
        q: [
          ["mc", "Conflict threatens the Strait of Hormuz. First-order market move?", ["Oil up", "Oil down", "Gold down"], 0, "Supply risk → higher crude prices."],
          ["mc", "In a risk-off shock, which usually falls?", ["Gold", "US Treasuries' prices", "Emerging-market equities"], 2, "Money flees to safety."],
          ["tf", "Tariffs tend to raise import prices for domestic buyers.", true, "Partly passed through to consumers."],
          ["mc", "Why do Taiwan tensions worry tech investors?", ["Most leading-edge chips are made there", "It controls oil supply", "It owns US debt"], 0, "TSMC is critical to the AI supply chain."],
          ["mc", "The UK's 2022 gilt crisis hit which investors hardest?", ["Pension funds using LDI strategies", "Retail crypto traders", "Oil producers"], 0, "Margin calls forced gilt selling."]
        ] },
      { t: "Thinking like the market", teach: [
        ["Forward-looking", "Prices reflect <b>expected</b> future cash flows and rates. 'Priced in' = already in expectations. Fed funds futures show the path of rates the market expects."],
        ["Rates drive everything", "Higher yields hurt long-duration assets (growth/tech) most. <b>Cyclicals</b> (industrials, banks, energy) lead in recoveries; <b>defensives</b> (staples, utilities, healthcare) in slowdowns. A strong dollar squeezes emerging markets."]],
        q: [
          ["mc", "Yields jump. Which equity style usually suffers most?", ["Long-duration growth stocks", "Value stocks", "Banks"], 0, "Cash flows far in the future get discounted harder."],
          ["mc", "Which sector is defensive?", ["Utilities", "Industrials", "Semiconductors"], 0, "Demand is stable through the cycle."],
          ["tf", "If a rate cut is fully priced in, delivering it may barely move markets.", true, "No surprise, little reaction."],
          ["mc", "Where do traders read the expected path of Fed rates?", ["Fed funds futures", "The VIX", "Gold prices"], 0, "Futures imply rate probabilities."],
          ["mc", "A much stronger USD tends to…", ["help EM borrowers with dollar debt", "pressure EM borrowers with dollar debt"], 1, "Their debt gets more expensive in local currency."]
        ] }
    ] },
    { t: "Interview ready", d: "Technicals, markets, behavioural", lessons: [
      { t: "Technical classics", teach: [
        ["Walk me through a DCF", "Project unlevered FCF ~5 years → terminal value (perpetuity growth or exit multiple) → discount at WACC → EV → subtract net debt → equity value → ÷ diluted shares."],
        ["Other favourites", "Why EV/EBITDA over P/E? Capital-structure neutral.<br>Goodwill = purchase price − fair value of net identifiable assets.<br>Negative working capital (e.g. subscriptions, supermarkets) = customers fund the business."]],
        q: [
          ["mc", "After calculating EV in a DCF, how do you get to share price?", ["Add net debt, ÷ basic shares", "Subtract net debt, ÷ diluted shares", "Multiply by P/E"], 1, "EV − net debt = equity value."],
          ["mc", "Paid 500 for a company with net identifiable assets worth 350. Goodwill?", ["150", "350", "850"], 0, "500 − 350."],
          ["tf", "A supermarket that's paid by customers before paying suppliers has negative working capital.", true, "Suppliers effectively finance it."],
          ["mc", "Why do DCFs use unlevered FCF with WACC?", ["Both reflect all capital providers", "It's easier to forecast", "Tax rules require it"], 0, "Consistency: EV-level cash flows, EV-level discount rate."],
          ["mc", "Which would NOT change EV?", ["Issuing shares to repay debt", "A big operational improvement", "A rise in the discount rate"], 0, "Capital-structure swaps leave EV unchanged (ignoring taxes/distress)."]
        ] },
      { t: "Markets interviews", teach: [
        ["Pitch a stock in 2 minutes", "1) What it does · 2) Thesis: why the market is wrong · 3) Catalysts & timeline · 4) Valuation & target · 5) Key risks and what would change your mind."],
        ["Know your levels", "Before any interview, know roughly: S&P 500, 10y Treasury yield, Fed funds rate, EUR/USD, GBP/USD, Brent, gold, and one story driving each. The <b>News</b> tab's market board helps."]],
        q: [
          ["mc", "The most important part of a stock pitch is…", ["the company history", "a variant view with catalysts", "the CEO's background"], 1, "Why you differ from consensus, and what will prove it."],
          ["tf", "You should always state what would make you wrong.", true, "Shows risk thinking."],
          ["mc", "Interviewer: 'Oil just jumped 8%. Who wins?'", ["Airlines", "Upstream energy producers", "Car rental firms"], 1, "Producers' revenue rises; airlines' costs rise."],
          ["mc", "'What's a trade you like?' A good answer includes…", ["entry, rationale, catalyst, risk/stop", "only the asset name", "a guaranteed return"], 0, "Structure like a trader."],
          ["mc", "Market sizing: number of coffees sold daily in London? Start with…", ["population and the share who drink coffee", "the price of beans", "Starbucks' revenue"], 0, "Top-down: population × % drinkers × cups/day."]
        ] },
      { t: "Behavioural & internship craft", teach: [
        ["Tell me about yourself", "60–90 seconds: past → present → why this role. Use <b>STAR</b> for stories: Situation, Task, Action, Result. Quantify results."],
        ["Winning the internship", "Triple-check numbers & formatting · keep a notebook so you never ask twice · batch questions · show up early · learn Excel shortcuts (no mouse) · ask for feedback mid-way · network with juniors, not just MDs."]],
        q: [
          ["mc", "STAR stands for…", ["Situation, Task, Action, Result", "Strategy, Tactics, Analysis, Review", "Start, Target, Achieve, Repeat"], 0, "The classic behavioural framework."],
          ["mc", "You spot an error in a deck you already sent. Best move?", ["Hope nobody notices", "Flag it to your associate immediately with a fix", "Blame the template"], 1, "Ownership builds trust."],
          ["tf", "Batching questions to your associate is better than interrupting constantly.", true, "Respect their time."],
          ["mc", "'Why investment banking?' The weakest answer is…", ["the steep learning curve and deal exposure", "the money", "working with clients on big decisions"], 1, "Money alone signals you'll leave."],
          ["mc", "How long should 'tell me about yourself' run?", ["10 seconds", "60–90 seconds", "5 minutes"], 1, "Concise and structured."]
        ] }
    ] }
  ]
};
