(function () {
  "use strict";

  /* ---- STATE DATA ---- */
  var STATE_DATA = {
    "AK": {
      name: "Alaska",
      abbr: "AK",
      effectiveRate: 1.04,
      assessmentRatio: 100.0,
      medianHomeTax: 3650,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by borough; Anchorage: July 15 and September 15; Fairbanks: August 15 and November 15",
      reassessmentCycle: "Annual",
      appealDeadline: "Within 30 days of assessment notice; typically by March 31 to Board of Equalization",
      appealDeadlineMonth: 3,
      penaltyRate: "10% penalty plus 10.5% annual interest on delinquent taxes",
      redemptionPeriod: "No standard redemption period; varies by borough (tax deed state)",
      homesteadExemption: "First $150,000 of assessed value exempt for seniors (65+) and disabled veterans",
      region: "Pacific",
      notes: "No state income tax or sales tax. Property tax is primary revenue source for boroughs. Not all areas levy property tax. Unorganized boroughs have no property tax."
    },
    "AL": {
      name: "Alabama",
      abbr: "AL",
      effectiveRate: 0.39,
      assessmentRatio: 10.0,
      medianHomeTax: 738,
      paymentFrequency: "Annual",
      dueDates: "October 1; delinquent after December 31",
      reassessmentCycle: "Every 4 years",
      appealDeadline: "Within 30 days of notice or by the third Monday in January for Board of Equalization",
      appealDeadlineMonth: 1,
      penaltyRate: "8% penalty plus 1% per month interest after December 31",
      redemptionPeriod: "3 years from date of tax lien sale",
      homesteadExemption: "Up to $4,000 in assessed value ($40,000 market value at 10% ratio); over-65 full exemption on state taxes",
      region: "Southeast",
      notes: "Lowest median property tax in the US. Assessment ratio is only 10% of fair market value for residential property (20% for commercial). County-level millage rates vary widely."
    },
    "AR": {
      name: "Arkansas",
      abbr: "AR",
      effectiveRate: 0.57,
      assessmentRatio: 20.0,
      medianHomeTax: 1003,
      paymentFrequency: "Annual",
      dueDates: "Due between March 1 and October 15; delinquent after October 15",
      reassessmentCycle: "Every 3 years (by county, on rotating schedule)",
      appealDeadline: "Within 30 days of notice to County Equalization Board; typically by third Monday in August",
      appealDeadlineMonth: 8,
      penaltyRate: "10% penalty after October 15 plus 10% annual interest on unpaid balance",
      redemptionPeriod: "2 years from date of tax sale for homestead; 1 year for non-homestead",
      homesteadExemption: "$350 tax credit on homestead; disabled veterans up to full exemption; over-65/disabled freezes assessed value",
      region: "Southeast",
      notes: "Assessment ratio is 20% of appraised market value. Amendment 79 freezes assessed value for homeowners 65+ or disabled. County-level millage rates apply."
    },
    "AZ": {
      name: "Arizona",
      abbr: "AZ",
      effectiveRate: 0.55,
      assessmentRatio: 10.0,
      medianHomeTax: 1898,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due October 1; second half due March 1",
      reassessmentCycle: "Annual (notices mailed by March 1)",
      appealDeadline: "Within 60 days of assessment notice or by the deadline set by county assessor (typically April-May)",
      appealDeadlineMonth: 4,
      penaltyRate: "16% annual interest on delinquent taxes",
      redemptionPeriod: "3 years from date of tax lien certificate sale (investors earn up to 16% interest)",
      homesteadExemption: "$150,000 equity protection (bankruptcy); no general property tax exemption, but seniors/disabled may qualify for property tax deferral",
      region: "Southwest",
      notes: "Assessment ratio is 10% for residential (owner-occupied) and 15-18% for commercial. Tax lien certificate state. Proposition 117 caps annual assessed value increases at 5%."
    },
    "CA": {
      name: "California",
      abbr: "CA",
      effectiveRate: 0.71,
      assessmentRatio: 100.0,
      medianHomeTax: 4499,
      paymentFrequency: "Semi-Annual",
      dueDates: "First installment due November 1 (delinquent December 10); second installment due February 1 (delinquent April 10)",
      reassessmentCycle: "At change of ownership or new construction (Prop 13); 2% max annual CPI increase otherwise",
      appealDeadline: "July 2 to September 15 (or November 30 in some counties) for regular assessment appeals",
      appealDeadlineMonth: 9,
      penaltyRate: "10% penalty on delinquent installment; after June 30 becomes tax-defaulted with 1.5% per month penalty",
      redemptionPeriod: "5 years from date of default before property can be sold at tax deed sale; owner may redeem anytime before sale",
      homesteadExemption: "$300,000-$600,000 equity protection (varies by county median home price); $7,000 assessed value exemption for owner-occupied homes",
      region: "Pacific",
      notes: "Proposition 13 (1978) caps tax rate at 1% of assessed value plus voter-approved bonds. Assessed value based on purchase price, not current market value. Proposition 19 (2020) allows seniors to transfer tax base statewide."
    },
    "CO": {
      name: "Colorado",
      abbr: "CO",
      effectiveRate: 0.49,
      assessmentRatio: 6.7,
      medianHomeTax: 2459,
      paymentFrequency: "Semi-Annual",
      dueDates: "Full payment due April 30; or first half due February 28, second half due June 15",
      reassessmentCycle: "Every 2 years (odd-numbered years)",
      appealDeadline: "Within 30 days of Notice of Valuation (mailed by May 1); protest deadline is June 1",
      appealDeadlineMonth: 6,
      penaltyRate: "1% per month interest on delinquent taxes; additional advertising and distraint fees",
      redemptionPeriod: "3 years from date of treasurer's deed application (tax lien sale state)",
      homesteadExemption: "50% of first $200,000 in actual value for seniors (65+) and disabled veterans who have resided in the home for 10+ years",
      region: "West",
      notes: "Residential assessment ratio was temporarily reduced from 7.15% to 6.7% (Senate Bill 23-303). Gallagher Amendment previously limited residential share of property tax. TABOR limits revenue growth."
    },
    "CT": {
      name: "Connecticut",
      abbr: "CT",
      effectiveRate: 1.96,
      assessmentRatio: 70.0,
      medianHomeTax: 6575,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by town; typically July 1 and January 1 (some towns collect quarterly)",
      reassessmentCycle: "Every 5 years (revaluation required by statute)",
      appealDeadline: "Within 30 days of revaluation or by February 20 to Board of Assessment Appeals",
      appealDeadlineMonth: 2,
      penaltyRate: "1.5% per month (18% annually) interest on delinquent taxes from due date",
      redemptionPeriod: "No statutory redemption period after tax sale; owner may pay prior to sale",
      homesteadExemption: "No general homestead exemption; veterans exemption up to $1,500 assessed value; elderly/disabled circuit breaker tax credit up to $1,250",
      region: "New England",
      notes: "Third highest effective rate nationally. Assessment ratio is 70% of fair market value. Mill rates set by each municipality. Some of the highest per-capita property tax burdens in the country."
    },
    "DC": {
      name: "District of Columbia",
      abbr: "DC",
      effectiveRate: 0.57,
      assessmentRatio: 100.0,
      medianHomeTax: 3515,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due March 31; second half due September 15",
      reassessmentCycle: "Annual",
      appealDeadline: "Within 30 days of assessment notice (typically by April 1 to OTR Real Property Assessment Division)",
      appealDeadlineMonth: 4,
      penaltyRate: "10% penalty plus 1.5% per month interest on delinquent taxes",
      redemptionPeriod: "6 months from date of tax sale for residential owner-occupied; extendable by court order",
      homesteadExemption: "$87,500 reduction in assessed value for owner-occupied primary residence; senior/disabled additional $82,850 reduction",
      region: "Mid-Atlantic",
      notes: "Separate rate for residential (0.85%) vs commercial (1.65-1.89%). Homestead deduction significantly reduces effective rate for owner-occupants. Tax cap limits annual assessment increases to 10% for homestead properties."
    },
    "DE": {
      name: "Delaware",
      abbr: "DE",
      effectiveRate: 0.53,
      assessmentRatio: 100.0,
      medianHomeTax: 1832,
      paymentFrequency: "Annual",
      dueDates: "Varies by county; Kent County: September 30; New Castle County: September 30; Sussex County: September 30",
      reassessmentCycle: "No regular cycle; last county-wide reassessments were decades ago (New Castle County last in 1983)",
      appealDeadline: "Varies by county; typically within 30 days of assessment notice; New Castle County Board of Assessment meets annually",
      appealDeadlineMonth: 4,
      penaltyRate: "1.5% per month (18% annually) penalty on delinquent taxes; varies by county",
      redemptionPeriod: "60 days after Monitions Court sale; property may be redeemed before sheriff's sale",
      homesteadExemption: "No general homestead exemption; seniors (65+) may receive School Property Tax Credit of up to 50% of school taxes",
      region: "Mid-Atlantic",
      notes: "Assessments are based on outdated property values in many counties. No state property tax. Known for low property tax rates despite no regular reassessment cycle."
    },
    "FL": {
      name: "Florida",
      abbr: "FL",
      effectiveRate: 0.8,
      assessmentRatio: 100.0,
      medianHomeTax: 2855,
      paymentFrequency: "Annual",
      dueDates: "Due November 1; delinquent after March 31. Discounts: 4% if paid in November, 3% December, 2% January, 1% February",
      reassessmentCycle: "Annual (January 1 assessment date)",
      appealDeadline: "Within 25 days of TRIM notice (typically mid-August to mid-September) to Value Adjustment Board",
      appealDeadlineMonth: 9,
      penaltyRate: "3% penalty on April 1; additional 1.5% per month interest; tax certificate sale on June 1",
      redemptionPeriod: "2 years from date of tax certificate sale before tax deed application can be filed",
      homesteadExemption: "Up to $50,000 ($25,000 applies to all taxes; additional $25,000 for assessed value $50K-$75K, excludes school taxes). Save Our Homes cap limits increases to 3% or CPI.",
      region: "Southeast",
      notes: "No state income tax; property tax is major revenue source. Save Our Homes (SOH) amendment caps annual assessment increases at 3% or CPI for homesteaded properties. Portability allows transferring SOH savings to new homestead."
    },
    "GA": {
      name: "Georgia",
      abbr: "GA",
      effectiveRate: 0.83,
      assessmentRatio: 40.0,
      medianHomeTax: 2360,
      paymentFrequency: "Annual",
      dueDates: "Varies by county; most counties due between October and December. Fulton County: due within 60 days of billing",
      reassessmentCycle: "Annual (January 1 assessment date)",
      appealDeadline: "Within 45 days of assessment notice to County Board of Tax Assessors (typically April-May)",
      appealDeadlineMonth: 4,
      penaltyRate: "5% penalty after 120 days delinquent; 1% per month interest on unpaid taxes; additional penalties for continued delinquency",
      redemptionPeriod: "12 months from date of tax sale (right of redemption); must pay price plus 20% premium in first year",
      homesteadExemption: "Standard $2,000 off assessed value for state taxes; local exemptions vary. Seniors (62+) may exempt up to $10,000 or full school tax exemption (65+) depending on county/income.",
      region: "Southeast",
      notes: "Assessment ratio is 40% of fair market value. Millage rates set locally by county, city, and school district. Floating homestead exemption available in some counties adjusts with home value."
    },
    "HI": {
      name: "Hawaii",
      abbr: "HI",
      effectiveRate: 0.27,
      assessmentRatio: 100.0,
      medianHomeTax: 2260,
      paymentFrequency: "Semi-Annual",
      dueDates: "First installment due August 20; second installment due February 20",
      reassessmentCycle: "Annual",
      appealDeadline: "Within 90 days of assessment notice (typically by April 9 for Real Property Board of Review)",
      appealDeadlineMonth: 4,
      penaltyRate: "1% per month (12% annually) interest on delinquent taxes",
      redemptionPeriod: "1 year from date of tax sale (right of redemption); must pay purchase price plus 12% interest",
      homesteadExemption: "$100,000 exemption for owner-occupants; $140,000 for homeowners 70+; up to $160,000 depending on age",
      region: "Pacific",
      notes: "Lowest effective property tax rate in the US. High home values mean taxes are still significant in dollar terms. Different rates for owner-occupied vs investment/rental properties (residential investment rate is roughly double)."
    },
    "IA": {
      name: "Iowa",
      abbr: "IA",
      effectiveRate: 1.43,
      assessmentRatio: 100.0,
      medianHomeTax: 2860,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due September 1; second half due March 1",
      reassessmentCycle: "Every 2 years (odd-numbered years; equalization in even years)",
      appealDeadline: "By April 30 to local Board of Review (or within 5 days of adjournment of board session)",
      appealDeadlineMonth: 4,
      penaltyRate: "1.5% per month (18% annually) penalty on delinquent installments",
      redemptionPeriod: "2 years from date of tax sale (1 year 9 months for agricultural property)",
      homesteadExemption: "Homestead credit reduces taxes by up to $3,250 of taxable value. Military exemption up to $2,778. 100% disabled veterans fully exempt.",
      region: "Midwest",
      notes: "Rollback percentages reduce the taxable value from assessed value (residential rollback ~46%). This effectively lowers the assessment ratio well below 100% despite assessed values being at market value."
    },
    "ID": {
      name: "Idaho",
      abbr: "ID",
      effectiveRate: 0.53,
      assessmentRatio: 100.0,
      medianHomeTax: 2032,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due December 20; second half due June 20",
      reassessmentCycle: "Annual",
      appealDeadline: "By the fourth Monday in June to County Board of Equalization",
      appealDeadlineMonth: 6,
      penaltyRate: "2% penalty immediately; plus 1% per month interest on delinquent balance",
      redemptionPeriod: "14 months from date of tax deed recording (for residential property); varies for other property types",
      homesteadExemption: "50% of home value or $125,000 (whichever is less) for owner-occupied primary residence",
      region: "West",
      notes: "Property tax circuit breaker program for seniors (65+) and disabled; provides up to $1,500 tax reduction based on income. Rapid home value growth has increased tax burdens in recent years."
    },
    "IL": {
      name: "Illinois",
      abbr: "IL",
      effectiveRate: 2.07,
      assessmentRatio: 33.33,
      medianHomeTax: 5100,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by county; Cook County: March and December; most other counties: June and September",
      reassessmentCycle: "Every 4 years (every 3 years in Cook County; triennial reassessment by township)",
      appealDeadline: "Within 30 days of assessment notice to Board of Review; Cook County has separate schedule per township",
      appealDeadlineMonth: 8,
      penaltyRate: "1.5% per month (18% annually) on delinquent taxes",
      redemptionPeriod: "2.5 years for residential (1-6 units); 2 years for commercial/industrial from date of tax sale",
      homesteadExemption: "$10,000 reduction in EAV (Cook County); $6,000 in all other counties. Senior freeze for those 65+ with income under $65,000.",
      region: "Midwest",
      notes: "Second highest effective rate in the US. Assessment at 33.33% of fair market value (1/3). Cook County uses different classification system. Heavy reliance on property tax to fund schools and local government. Tax cap (PTELL) limits levy increases."
    },
    "IN": {
      name: "Indiana",
      abbr: "IN",
      effectiveRate: 0.79,
      assessmentRatio: 100.0,
      medianHomeTax: 1434,
      paymentFrequency: "Semi-Annual",
      dueDates: "May 10 and November 10 (mandatory semi-annual)",
      reassessmentCycle: "Annual trending (market-based reassessment every year; general reassessment as needed)",
      appealDeadline: "Within 45 days of Form 11 notice (tax statement) or June 15, whichever is later, to county assessor",
      appealDeadlineMonth: 6,
      penaltyRate: "10% penalty on delinquent taxes; additional 10% after sheriff sale advertising begins",
      redemptionPeriod: "120 days from date of tax sale for owner-occupied residential (extendable to 1 year); no redemption for vacant/abandoned",
      homesteadExemption: "Standard deduction of lesser of 60% of assessed value or $48,000; supplemental deduction of 35% on next $600,000 of AV",
      region: "Midwest",
      notes: "Constitutional cap: 1% of assessed value for homesteads, 2% for other residential/agricultural, 3% for commercial/industrial. This circuit breaker significantly limits actual tax bills."
    },
    "KS": {
      name: "Kansas",
      abbr: "KS",
      effectiveRate: 1.33,
      assessmentRatio: 11.5,
      medianHomeTax: 2860,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due December 20; second half due May 10. Full payment option by December 20.",
      reassessmentCycle: "Annual (January 1 valuation date)",
      appealDeadline: "By March 15 (informal) or by the deadline stated on valuation notice to County Appraiser",
      appealDeadlineMonth: 3,
      penaltyRate: "Delinquent taxes subject to county interest rate; typically 8-10% annually. Published yearly by county treasurer.",
      redemptionPeriod: "2-3 years from date of tax sale depending on property classification (residential typically 3 years)",
      homesteadExemption: "Homestead refund (tax credit) for low-income homeowners (income under $37,750); up to $700 refund. Unlimited equity protection in bankruptcy.",
      region: "Midwest",
      notes: "Assessment ratio is 11.5% for residential; 25% for commercial/industrial; 30% for agricultural. Tax lid limits annual mill levy increases. County appraiser values, county clerk sets rates."
    },
    "KY": {
      name: "Kentucky",
      abbr: "KY",
      effectiveRate: 0.8,
      assessmentRatio: 100.0,
      medianHomeTax: 1578,
      paymentFrequency: "Annual",
      dueDates: "Varies by county; most due between November 1 and January 31. 2% discount for early payment in many counties.",
      reassessmentCycle: "Every 4 years (Property Valuation Administrators conduct full revaluation on 4-year cycle)",
      appealDeadline: "Within 1 year of January 1 assessment date; formal appeal to County Board of Assessment Appeals or by May 1",
      appealDeadlineMonth: 5,
      penaltyRate: "2% discount if paid early; 5% penalty after due date; 10% add-on for sheriff's collection; 12% annual interest on liens",
      redemptionPeriod: "1 year from date of tax lien sale (certificate of delinquency sale)",
      homesteadExemption: "$46,800 exemption (2024-2025) for homeowners 65+ or totally disabled",
      region: "Southeast",
      notes: "State property tax rate is $0.1190 per $100 of assessed value. Local rates added on top by county, city, school, and special districts. Annual House Bill 1 adjusts rates to be revenue-neutral with reassessments."
    },
    "LA": {
      name: "Louisiana",
      abbr: "LA",
      effectiveRate: 0.51,
      assessmentRatio: 10.0,
      medianHomeTax: 1146,
      paymentFrequency: "Annual",
      dueDates: "Due December 31; delinquent after January 1. Some parishes allow installments.",
      reassessmentCycle: "Every 4 years (next general reassessment due in 2024 for tax year 2025)",
      appealDeadline: "Within 15 days after notice of assessment (typically August-September) to local Board of Review; then to Louisiana Tax Commission by October 15",
      appealDeadlineMonth: 9,
      penaltyRate: "1% per month interest on delinquent taxes plus potential collection fees; property advertised for sale after 2 years",
      redemptionPeriod: "3 years from date of tax sale (adjudicated property); owner must pay all taxes, interest, costs, and 5% penalty per annum",
      homesteadExemption: "First $75,000 of fair market value ($7,500 assessed value at 10% ratio) exempt for owner-occupied residence. Special assessment level freeze for 65+ with income under $100,000.",
      region: "Southeast",
      notes: "Assessment ratio is 10% for residential; 15% for commercial. Homestead exemption is one of the most generous in the nation relative to home values. Constitution sets maximum millage rates."
    },
    "MA": {
      name: "Massachusetts",
      abbr: "MA",
      effectiveRate: 1.12,
      assessmentRatio: 100.0,
      medianHomeTax: 5813,
      paymentFrequency: "Quarterly",
      dueDates: "Quarterly: August 1, November 1, February 1, May 1 (preliminary bills in Q1-Q2; actual bills in Q3-Q4)",
      reassessmentCycle: "Annual (certification by Department of Revenue every 3 years; annual interim adjustments)",
      appealDeadline: "Within 30 days of actual tax bill (Q3 bill) to local Board of Assessors; typically by February 1",
      appealDeadlineMonth: 2,
      penaltyRate: "14% annual interest on delinquent taxes; demand fees; tax lien after demand",
      redemptionPeriod: "6 months from date of tax taking (land court petition for foreclosure); owner can redeem before foreclosure decree",
      homesteadExemption: "$125,000 equity protection from creditors (automatic); $500,000 if declared. Residential tax exemption (Clause 41A) for seniors allows deferral.",
      region: "New England",
      notes: "Proposition 2.5 limits total property tax levy to 2.5% of assessed value and annual increases to 2.5%. Split tax rates allowed (higher commercial vs residential). Very high median taxes due to high home values."
    },
    "MD": {
      name: "Maryland",
      abbr: "MD",
      effectiveRate: 0.99,
      assessmentRatio: 100.0,
      medianHomeTax: 3660,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due September 30; second half due December 31 (mandatory semi-annual for owner-occupied residential)",
      reassessmentCycle: "Every 3 years (1/3 of properties reassessed each year on rotating cycle); phased-in over 3 years",
      appealDeadline: "Within 45 days of assessment notice to Supervisor of Assessments; then within 30 days to Property Tax Assessment Appeal Board",
      appealDeadlineMonth: 1,
      penaltyRate: "Varies by county; typically 1-2% per month interest on delinquent taxes; some counties charge additional penalties",
      redemptionPeriod: "6 months from date of tax sale for owner-occupied residential (right of redemption); 4 months for other properties. Extended by filing in court.",
      homesteadExemption: "Homestead Tax Credit caps annual assessment increases at 10% (or lower if set by county). No fixed dollar exemption but credit offsets excess increases. Baltimore City cap is 4%.",
      region: "Mid-Atlantic",
      notes: "Triennial reassessment with phased-in increases is unique. Counties and municipalities add their own rates on top of state rate. Homestead credit is automatic for qualifying properties. Baltimore City has notably higher rates than suburban counties."
    },
    "ME": {
      name: "Maine",
      abbr: "ME",
      effectiveRate: 1.13,
      assessmentRatio: 100.0,
      medianHomeTax: 3200,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by municipality; commonly due in September and March, or October and April",
      reassessmentCycle: "No fixed cycle (state recommends at least every 10 years; many towns have gone much longer)",
      appealDeadline: "Within 185 days of commitment date to local Board of Assessment Review; then to County Commissioners or State Board of Property Tax Review",
      appealDeadlineMonth: 4,
      penaltyRate: "7% to 12% annual interest on delinquent taxes (set by municipality); typically 8%",
      redemptionPeriod: "18 months from date of tax lien filing (automatic foreclosure after 18 months if not redeemed)",
      homesteadExemption: "$25,000 exemption on assessed value for primary residence (owner must have owned Maine homestead for 12+ months)",
      region: "New England",
      notes: "No regular reassessment schedule leads to wide disparities in assessment levels. State Revenue Sharing helps offset property tax burden. Circuit breaker refund program available for income-eligible homeowners."
    },
    "MI": {
      name: "Michigan",
      abbr: "MI",
      effectiveRate: 1.38,
      assessmentRatio: 50.0,
      medianHomeTax: 3100,
      paymentFrequency: "Semi-Annual",
      dueDates: "Summer tax due July 1 (delinquent September 14); winter tax due December 1 (delinquent February 14). Varies by locality.",
      reassessmentCycle: "Annual (assessments updated yearly; Proposal A caps taxable value increases at 5% or CPI, whichever is less, until sale)",
      appealDeadline: "By March Board of Review meeting (first or second week of March); written protest deadline varies by locality",
      appealDeadlineMonth: 3,
      penaltyRate: "1% per month penalty on summer taxes; 1% per month on winter taxes; after March 1 adds 4% administration fee; county forfeiture at 4% per month",
      redemptionPeriod: "1 year from March 1 following forfeiture (approximately 21 months from delinquency date)",
      homesteadExemption: "Principal Residence Exemption (PRE): exempt from 18-mill school operating tax (saves ~$1,000-$2,000/year for average home). Must be owner-occupied.",
      region: "Midwest",
      notes: "Proposal A (1994) caps taxable value growth at lesser of 5% or CPI until ownership transfer, when it uncaps to 50% of true cash value. Two separate tax seasons (summer/winter) with different collecting authorities. Headlee Amendment limits revenue growth."
    },
    "MN": {
      name: "Minnesota",
      abbr: "MN",
      effectiveRate: 1.02,
      assessmentRatio: 100.0,
      medianHomeTax: 3060,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due May 15; second half due October 15",
      reassessmentCycle: "Annual (January 2 assessment date)",
      appealDeadline: "By April 30 to local Board of Appeal and Equalization; then to County Board of Appeal by June 30",
      appealDeadlineMonth: 4,
      penaltyRate: "3% penalty after May 15; additional 7% after June 1 (total 10%); 1% per month interest starting the following year",
      redemptionPeriod: "5 years for agricultural/homestead property; 1 year for abandoned property; standard residential varies",
      homesteadExemption: "Market Value Homestead Credit: reduced tax rate on first $76,000 of value. Property Tax Refund (circuit breaker) for income-eligible homeowners.",
      region: "Midwest",
      notes: "Class rate system applies different rates to different property types. Homestead market value exclusion reduces taxable market value. State aids to local governments help offset property taxes. Complex classification system."
    },
    "MO": {
      name: "Missouri",
      abbr: "MO",
      effectiveRate: 0.88,
      assessmentRatio: 19.0,
      medianHomeTax: 2060,
      paymentFrequency: "Annual",
      dueDates: "Due December 31; delinquent after December 31. Some counties offer installment plans.",
      reassessmentCycle: "Every 2 years (odd-numbered years; reassessment notices sent in even-numbered years prior to January 1)",
      appealDeadline: "By the second Monday in July to County Board of Equalization after receiving assessment notice",
      appealDeadlineMonth: 7,
      penaltyRate: "1% per month (starting January 1) plus potential collection fees and auction costs",
      redemptionPeriod: "1 year from date of tax sale for first and second offerings; no redemption for third offering",
      homesteadExemption: "Tax credit (not exemption) for seniors (65+) and disabled: up to $750 credit based on income (for renters and homeowners). No standard homestead exemption.",
      region: "Midwest",
      notes: "Assessment ratio is 19% for residential; 32% for commercial; 12% for agricultural. Hancock Amendment limits revenue growth. Reassessment in odd years with notices. State law requires revenue-neutral rate adjustments."
    },
    "MS": {
      name: "Mississippi",
      abbr: "MS",
      effectiveRate: 0.63,
      assessmentRatio: 10.0,
      medianHomeTax: 1189,
      paymentFrequency: "Annual",
      dueDates: "Due February 1; delinquent after February 1. Some counties allow earlier payment.",
      reassessmentCycle: "Every 4 years (county assessors perform full reappraisal on 4-year cycle)",
      appealDeadline: "By April 1 to local Board of Supervisors sitting as Board of Equalization",
      appealDeadlineMonth: 4,
      penaltyRate: "1% per month penalty on delinquent taxes; property sold at tax sale in August if prior year taxes unpaid",
      redemptionPeriod: "2 years from date of tax sale; owner must pay purchase price plus 1.5% per month interest",
      homesteadExemption: "First $7,500 of assessed value ($75,000 market value at 10% ratio) exempt from all ad valorem taxes. Additional $7,500 for disabled/65+ ($150,000 total market value exempt).",
      region: "Southeast",
      notes: "Assessment ratio is 10% for residential; 15% for all other real property. Low effective rate despite moderate millage rates because of low assessment ratio. Homestead exemption combined with low assessment ratio makes Mississippi very favorable for homeowners."
    },
    "MT": {
      name: "Montana",
      abbr: "MT",
      effectiveRate: 0.74,
      assessmentRatio: 1.35,
      medianHomeTax: 2315,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due November 30; second half due May 31",
      reassessmentCycle: "Every 2 years (reappraisal cycle; phased in over 2-year period)",
      appealDeadline: "Within 30 days of classification and appraisal notice (typically by the first Monday in June) to County Tax Appeal Board",
      appealDeadlineMonth: 6,
      penaltyRate: "2% penalty immediately upon delinquency; plus 5/6% per month interest (10% annually)",
      redemptionPeriod: "3 years from date of tax lien assignment; right of redemption with interest and penalties",
      homesteadExemption: "No traditional homestead exemption. Residential property taxed at lower rate (1.35% of market value is taxable). Property tax assistance program (PTAP) for low-income seniors/disabled.",
      region: "West",
      notes: "Complex tax rate system: residential property taxed at 1.35% of market value, then mill levy applied to that amount. No sales tax. Legislature has adjusted residential rate to mitigate property tax growth."
    },
    "NC": {
      name: "North Carolina",
      abbr: "NC",
      effectiveRate: 0.76,
      assessmentRatio: 100.0,
      medianHomeTax: 2100,
      paymentFrequency: "Annual",
      dueDates: "Due September 1; delinquent after January 5. Some counties bill in July with due date in September.",
      reassessmentCycle: "Every 4 years minimum (counties may choose more frequent, up to 8-year maximum between revaluations)",
      appealDeadline: "Within 30 days of assessment notice (typically by May-June for revaluation year) to County Board of Equalization and Review",
      appealDeadlineMonth: 5,
      penaltyRate: "2% penalty on first month after January 5; 0.75% per month thereafter (total max approximately 10%)",
      redemptionPeriod: "No standard redemption period; tax lien foreclosure requires 30-day notice. Owner may pay before judgment.",
      homesteadExemption: "Homestead exclusion for elderly (65+) and permanently disabled: first $25,000 or 50% of assessed value (whichever is greater) excluded if income under $36,700",
      region: "Southeast",
      notes: "Assessment at 100% of market value (use value available for agricultural/forestry land). Machinery Act governs property tax. County commissioners set rates. Revaluation years create tax shifts that can significantly impact individual bills."
    },
    "ND": {
      name: "North Dakota",
      abbr: "ND",
      effectiveRate: 0.94,
      assessmentRatio: 50.0,
      medianHomeTax: 2280,
      paymentFrequency: "Annual",
      dueDates: "Due January 1; delinquent after March 1 (or installments: first half by March 1, second half by October 15). 5% discount for full early payment.",
      reassessmentCycle: "Annual (property assessed annually at true and full value)",
      appealDeadline: "By April 1 to local Board of Equalization; then to County Board and State Board as needed",
      appealDeadlineMonth: 4,
      penaltyRate: "5% penalty if first installment not paid by March 1; 3% additional after October 15; 12% per annum interest on delinquent taxes",
      redemptionPeriod: "3 years from date of tax lien sale; owner can redeem by paying delinquent taxes plus interest and costs",
      homesteadExemption: "Homestead credit: reduces taxable value by $6,750 or percentage based on income. Disabled veterans exempt up to $120,000 of true and full value.",
      region: "Midwest",
      notes: "Assessment ratio is 50% of true and full value (4.5% for residential, 5% for commercial of assessed value as tax rates). Oil-producing counties benefit from severance tax revenue reducing property tax reliance."
    },
    "NE": {
      name: "Nebraska",
      abbr: "NE",
      effectiveRate: 1.54,
      assessmentRatio: 100.0,
      medianHomeTax: 3480,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due May 1; second half due September 1. Full payment option by April 1.",
      reassessmentCycle: "Annual (county assessors revalue all property yearly to maintain 92-100% of market value)",
      appealDeadline: "By June 30 to County Board of Equalization; then to Tax Equalization and Review Commission (TERC) within 30 days of county decision",
      appealDeadlineMonth: 6,
      penaltyRate: "14% annual interest on delinquent first half taxes; additional penalties apply after prolonged delinquency",
      redemptionPeriod: "3 years from date of tax sale; owner must pay all delinquent taxes, interest, and subsequent taxes",
      homesteadExemption: "Income-based homestead exemption for qualifying homeowners: exempts 1% to 100% of assessed value based on income level and household size. Maximum qualifying value $130,000.",
      region: "Midwest",
      notes: "Among the highest property tax rates in the nation. State requires assessments at 92-100% of market value. Legislature has passed multiple property tax relief measures. LB 1107 created refundable income tax credit for property taxes paid to schools."
    },
    "NH": {
      name: "New Hampshire",
      abbr: "NH",
      effectiveRate: 1.86,
      assessmentRatio: 100.0,
      medianHomeTax: 6505,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by town; typically July 1 and December 1 (or semi-annual in two installments set by municipality)",
      reassessmentCycle: "Every 5 years (statistical update required; full revaluation required by DRA)",
      appealDeadline: "By March 1 following final tax bill to local Board of Tax and Land Appeals or Superior Court",
      appealDeadlineMonth: 3,
      penaltyRate: "8% to 12% annual interest on delinquent taxes (set by municipality); most towns charge 8%",
      redemptionPeriod: "2 years from date of tax lien execution; after 2 years, municipality may deed the property",
      homesteadExemption: "No general homestead exemption. Elderly exemption available in many towns ($5,000-$175,000 depending on municipality/age). Veterans exemption: $500 standard credit.",
      region: "New England",
      notes: "No broad-based income tax or sales tax; property tax is primary revenue source. Among the highest property tax rates in the nation. Local education funding heavily reliant on property tax. Statewide education property tax partially equalizes funding."
    },
    "NJ": {
      name: "New Jersey",
      abbr: "NJ",
      effectiveRate: 2.23,
      assessmentRatio: 100.0,
      medianHomeTax: 9541,
      paymentFrequency: "Quarterly",
      dueDates: "Quarterly installments due: February 1, May 1, August 1, November 1",
      reassessmentCycle: "No regular cycle (county-ordered revaluation; many municipalities have not reassessed in decades; court-ordered revaluations becoming more common)",
      appealDeadline: "By April 1 to County Tax Board (or May 1 if revaluation/reassessment year). Tax Court appeal by April 1.",
      appealDeadlineMonth: 4,
      penaltyRate: "8% per annum interest on delinquent taxes; additional 6% penalty on amounts over $10,000 (total 14%)",
      redemptionPeriod: "2 years from date of tax sale certificate; after 2 years, lienholder may foreclose through Superior Court",
      homesteadExemption: "No homestead exemption. ANCHOR program provides rebates up to $1,750 for homeowners based on income. Senior/disabled freeze available (income under $150,000).",
      region: "Mid-Atlantic",
      notes: "Highest effective property tax rate in the nation. Property taxes fund local schools almost entirely. No homestead exemption available. ANCHOR rebate program partially offsets burden. Average property tax bill is highest in the US."
    },
    "NM": {
      name: "New Mexico",
      abbr: "NM",
      effectiveRate: 0.67,
      assessmentRatio: 33.33,
      medianHomeTax: 1530,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due November 10; second half due April 10. Full payment option by November 10.",
      reassessmentCycle: "Annual (property valued every year based on comparable sales)",
      appealDeadline: "Within 30 days of assessment notice (typically by April or May) to County Valuation Protest Board",
      appealDeadlineMonth: 5,
      penaltyRate: "1% per month penalty plus 1% per month interest on delinquent taxes (total 2% per month, 24% annually)",
      redemptionPeriod: "3 years from date of tax sale; owner may redeem by paying delinquent amount plus interest and costs",
      homesteadExemption: "Head of household exemption: $2,000 off taxable value. Veterans: additional $4,000. Disabled veterans: up to full exemption. 100% disabled veterans exempt from property tax.",
      region: "Southwest",
      notes: "Assessment ratio is 33.33% of market value. Yield control limits keep revenue growth in check. One-third value assessment combined with moderate mill rates produces relatively low effective rates. Low property values also keep bills modest."
    },
    "NV": {
      name: "Nevada",
      abbr: "NV",
      effectiveRate: 0.53,
      assessmentRatio: 35.0,
      medianHomeTax: 2060,
      paymentFrequency: "Quarterly",
      dueDates: "Quarterly installments due: third Monday of August, October, January, and March",
      reassessmentCycle: "Annual (July 1 assessment date); property reappraised every 5 years with annual adjustments in between",
      appealDeadline: "By January 15 to County Board of Equalization for the current tax year",
      appealDeadlineMonth: 1,
      penaltyRate: "4% penalty plus 10% per annum interest on delinquent installments; costs of advertising and sale added",
      redemptionPeriod: "2 years from date of tax deed recording; 120 days notice required before deed issuance",
      homesteadExemption: "$605,000 equity protection from creditors (adjusted periodically). No property tax exemption by default but veterans may receive up to $30,800 exemption; disabled veterans up to $61,600.",
      region: "West",
      notes: "Assessment ratio is 35% of taxable value. Tax cap: 3% annual increase for owner-occupied, 8% for other property. Abatement law limits tax bill growth. No state income tax; property tax is significant revenue source."
    },
    "NY": {
      name: "New York",
      abbr: "NY",
      effectiveRate: 1.62,
      assessmentRatio: 100.0,
      medianHomeTax: 6450,
      paymentFrequency: "Quarterly",
      dueDates: "Varies widely. NYC: quarterly (July 1, Oct 1, Jan 1, Apr 1). Other areas: varies by municipality; commonly January and July.",
      reassessmentCycle: "No statewide requirement; varies by municipality (some annual, many have not reassessed in decades). NYC updates annually.",
      appealDeadline: "NYC: by March 1 to Tax Commission. Other jurisdictions: on Grievance Day (fourth Tuesday in May for most towns)",
      appealDeadlineMonth: 5,
      penaltyRate: "Varies by jurisdiction. NYC: 7% interest first installment, up to 18% per annum. Other areas: typically 1-2% per month on delinquent taxes.",
      redemptionPeriod: "Varies by jurisdiction: typically 1-2 years from tax lien sale. NYC tax lien sale has no redemption period once deed transfers.",
      homesteadExemption: "STAR exemption: $30,000 off assessed value for school taxes (or Enhanced STAR $74,900 for seniors 65+ with income under $98,700). NYC: also has $40,000 co-op/condo abatement.",
      region: "Mid-Atlantic",
      notes: "Property tax rates vary enormously across the state. NYC has unique assessment classification system. STAR (School Tax Relief) is primary homeowner benefit. 2% property tax cap limits annual levy increases for local governments and school districts outside NYC."
    },
    "OH": {
      name: "Ohio",
      abbr: "OH",
      effectiveRate: 1.53,
      assessmentRatio: 35.0,
      medianHomeTax: 3300,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by county. Most counties: first half due February/March; second half due July/August. Common: February 15 and July 20.",
      reassessmentCycle: "Every 6 years with triennial update (sexennial reappraisal with interim 3-year update)",
      appealDeadline: "By March 31 (or 30 days after receipt of current value) to County Board of Revision for the current year",
      appealDeadlineMonth: 3,
      penaltyRate: "10% penalty on delinquent half; 1.5% per month (18% annually) interest on unpaid balance. Delinquent list published in newspaper.",
      redemptionPeriod: "No standard statutory redemption after foreclosure; owner may pay before confirmation of sale",
      homesteadExemption: "Homestead Exemption: $26,200 of assessed value for homeowners 65+ or permanently disabled (no income limit as of 2024). Reduces tax bill by approximately $400-$700 depending on local rates.",
      region: "Midwest",
      notes: "Assessment at 35% of appraised market value. H.B. 920 (tax reduction factor) automatically reduces voted inside millage to offset value increases. 10-mill non-voted limit on unvoted levies. Heavily reliant on property tax for school funding."
    },
    "OK": {
      name: "Oklahoma",
      abbr: "OK",
      effectiveRate: 0.85,
      assessmentRatio: 11.0,
      medianHomeTax: 1591,
      paymentFrequency: "Semi-Annual",
      dueDates: "Full payment due December 31; or first half due December 31, second half due March 31",
      reassessmentCycle: "Every 4 years (quadrennial reassessment; annual equalization)",
      appealDeadline: "By the fourth Monday in April to County Board of Equalization (or within 30 days of notice of increase)",
      appealDeadlineMonth: 4,
      penaltyRate: "1.5% per month (18% annually) penalty on delinquent taxes; property subject to tax sale after 3 years delinquency",
      redemptionPeriod: "2 years from date of county treasurer tax sale; owner must pay all delinquent taxes plus interest",
      homesteadExemption: "First $1,000 of assessed value ($9,091 market value at 11% ratio) exempt. Additional double homestead exemption for gross household income under $20,000. Unlimited equity protection in bankruptcy.",
      region: "Southwest",
      notes: "Assessment ratio is 11% for residential (13.75% for most counties). Cap of 5% on annual fair market value increases for homesteads. Low assessment ratio keeps bills manageable. Ad valorem cap limits mill levy increases."
    },
    "OR": {
      name: "Oregon",
      abbr: "OR",
      effectiveRate: 0.87,
      assessmentRatio: 100.0,
      medianHomeTax: 3480,
      paymentFrequency: "Annual",
      dueDates: "Due November 15. 3% discount for full early payment. 2/3 due November 15 and 1/3 due February 15 option.",
      reassessmentCycle: "Annual (Measure 50 caps assessed value growth at 3% per year; real market value assessed annually)",
      appealDeadline: "By December 31 to County Board of Property Tax Appeals (BOPTA); then to Oregon Tax Court by following July",
      appealDeadlineMonth: 12,
      penaltyRate: "1.33% per month interest on delinquent taxes; property subject to foreclosure after 3 years delinquency",
      redemptionPeriod: "2 years from date of judgment of foreclosure; county takes ownership if not redeemed",
      homesteadExemption: "No standard homestead exemption. Senior/disabled property tax deferral program available (interest rate 6%). Disabled veteran exemption up to $28,045. Oregon Property Tax Deferral for Seniors and Disabled.",
      region: "Pacific",
      notes: "Measure 5 (1990) caps tax rates at $5/$1,000 for education, $10/$1,000 for general government. Measure 50 (1997) rolled back assessed values to 90% of 1995-96 levels and caps increases at 3%/year. Gap between assessed and real market value can be large."
    },
    "PA": {
      name: "Pennsylvania",
      abbr: "PA",
      effectiveRate: 1.49,
      assessmentRatio: 100.0,
      medianHomeTax: 3508,
      paymentFrequency: "Annual",
      dueDates: "Varies widely. County/municipal taxes typically due with discount by March 31/April 30, face amount by June 30. School taxes due with discount by August 31, face by October 31.",
      reassessmentCycle: "No regular cycle; counties reassess sporadically (some not since 1970s-1980s). Court-ordered reassessments becoming more common.",
      appealDeadline: "By August 1 for most counties; Allegheny County by September 1 of preceding year; Philadelphia by October 7",
      appealDeadlineMonth: 8,
      penaltyRate: "Discount/face/penalty system: 2% discount for early payment; 10% penalty added after face deadline. Interest of 1-1.5% per month on delinquent taxes.",
      redemptionPeriod: "No statutory right of redemption after tax sale in most counties; upset sale followed by judicial sale. Some counties allow right to pay before sale.",
      homesteadExemption: "No state homestead exemption. Some school districts offer homestead exclusion funded by gaming revenue (average ~$200/year). Philadelphia has homestead exclusion of $80,000.",
      region: "Mid-Atlantic",
      notes: "Extreme assessment disparities due to lack of regular reassessment. Three separate tax bills: county, municipal, and school district. Discount/face/penalty system encourages early payment. Act 1 allows school districts to offer homestead/farmstead exclusions."
    },
    "RI": {
      name: "Rhode Island",
      abbr: "RI",
      effectiveRate: 1.4,
      assessmentRatio: 100.0,
      medianHomeTax: 4760,
      paymentFrequency: "Quarterly",
      dueDates: "Varies by municipality; typically quarterly (July, October, January, April) or semi-annually",
      reassessmentCycle: "Every 9 years with statistical update at year 6 (State law requires revaluation at least every 9 years with interim updates)",
      appealDeadline: "Within 90 days of first tax payment due date (typically by October for most municipalities)",
      appealDeadlineMonth: 10,
      penaltyRate: "Varies by municipality; typically 12-18% per annum interest on delinquent taxes; some municipalities charge 1.5% per month",
      redemptionPeriod: "1 year from date of tax sale; owner may redeem by paying sale price plus 10% penalty plus interest and costs",
      homesteadExemption: "No statewide homestead exemption; municipalities may offer local exemptions. Veterans exemption varies by city/town. Seniors may qualify for tax freeze in some municipalities.",
      region: "New England",
      notes: "High property tax burden relative to home values. Motor vehicle excise tax being phased out. Municipalities set own rates. Each city/town has its own assessment and billing cycle. Nine-year revaluation cycle is among the longest required by law."
    },
    "SC": {
      name: "South Carolina",
      abbr: "SC",
      effectiveRate: 0.53,
      assessmentRatio: 4.0,
      medianHomeTax: 1350,
      paymentFrequency: "Annual",
      dueDates: "Due January 15; delinquent after January 15. Tax bills mailed in October. Some counties allow earlier payment with discount.",
      reassessmentCycle: "Every 5 years (county-wide reassessment; 15% cap on assessment increases between reassessments unless ownership change)",
      appealDeadline: "Within 90 days of tax notice reflecting a change in value",
      appealDeadlineMonth: 1,
      penaltyRate: "3% penalty in first month (March); 10% after March; 15% after June; plus costs of tax sale",
      redemptionPeriod: "1 year from date of tax sale (Forfeited Land Commission sale); owner must pay taxes, interest, and costs",
      homesteadExemption: "First $50,000 of fair market value exempt from school operating taxes for owner-occupied. Seniors (65+) and disabled get additional exemptions. Assessment ratio of 4% makes effective exemption significant.",
      region: "Southeast",
      notes: "Lowest assessment ratio in the nation at 4% for owner-occupied residential (6% for other residential, 10.5% for commercial). Act 388 eliminated school operating taxes on owner-occupied homes and raised sales tax. Very favorable for owner-occupants."
    },
    "SD": {
      name: "South Dakota",
      abbr: "SD",
      effectiveRate: 1.08,
      assessmentRatio: 85.0,
      medianHomeTax: 2470,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due April 30; second half due October 31",
      reassessmentCycle: "Annual (full market value assessment each year)",
      appealDeadline: "By third Monday in March to local Board of Equalization (in person); then to County and State Board",
      appealDeadlineMonth: 3,
      penaltyRate: "Delinquent taxes accrue interest at 1% per month; additional costs for publication and tax deed proceedings",
      redemptionPeriod: "3 years (approximately 4 years from delinquency); tax deed issued to county if not redeemed",
      homesteadExemption: "No general homestead exemption. Unlimited equity protection in bankruptcy. Property tax freeze for seniors (disabled/70+ with income under $35,000). Paraplegic veterans fully exempt.",
      region: "Midwest",
      notes: "No state income tax; property tax is key revenue source. Assessment ratio target is 85% of market value but actual ratios vary. Productivity value used for agricultural land. Sales ratio studies ensure assessment uniformity."
    },
    "TN": {
      name: "Tennessee",
      abbr: "TN",
      effectiveRate: 0.56,
      assessmentRatio: 25.0,
      medianHomeTax: 1430,
      paymentFrequency: "Annual",
      dueDates: "Due October 1; delinquent after February 28 of following year. Some counties due in other months.",
      reassessmentCycle: "Every 4-6 years (varies by county; reappraisal cycle set by State Board of Equalization; most counties on 4 or 5 year cycle)",
      appealDeadline: "By June 15 to County Board of Equalization (or within 45 days of notice in reappraisal year)",
      appealDeadlineMonth: 6,
      penaltyRate: "0.5% penalty per month on delinquent taxes (6% annually); additional interest of 1% per month starting March 1",
      redemptionPeriod: "1 year from date of tax sale; owner may redeem by paying purchase price plus 10% interest",
      homesteadExemption: "Tax relief for elderly (65+), disabled, and disabled veterans: pays first $30,000 of full market value only. Additional state-funded reimbursement available.",
      region: "Southeast",
      notes: "Assessment ratio is 25% for residential/farm; 40% for commercial/industrial. No state income tax on wages. Low assessment ratio keeps property taxes modest. State Board of Equalization oversees assessment uniformity."
    },
    "TX": {
      name: "Texas",
      abbr: "TX",
      effectiveRate: 1.6,
      assessmentRatio: 100.0,
      medianHomeTax: 4400,
      paymentFrequency: "Annual",
      dueDates: "Due January 31; delinquent after January 31. Partial payment plans available. Over-65 may pay in quarterly installments.",
      reassessmentCycle: "Annual (January 1 appraisal date; Central Appraisal Districts value all property yearly)",
      appealDeadline: "By May 15 or within 30 days of appraisal notice (whichever is later) to Appraisal Review Board",
      appealDeadlineMonth: 5,
      penaltyRate: "7% penalty in February; increases monthly (up to 12% by July 1); plus 1% per month interest. After July 1: additional 20% attorney collection fee.",
      redemptionPeriod: "2 years for homestead/agricultural property (25% premium first year, 50% second year); 6 months for other property (25% premium)",
      homesteadExemption: "$100,000 exemption for school district taxes (increased from $40,000 in 2023). Over-65 or disabled: additional $10,000 school exemption plus tax ceiling freeze. Optional local exemptions up to 20% of value.",
      region: "Southwest",
      notes: "No state income tax; property tax is primary state/local revenue source. Among the highest effective rates nationally. SB 2 (2023) raised school homestead exemption to $100,000. Franchise tax (business) partially offsets property tax reliance. Appraisal caps at 10% annually for homesteads."
    },
    "UT": {
      name: "Utah",
      abbr: "UT",
      effectiveRate: 0.52,
      assessmentRatio: 55.0,
      medianHomeTax: 2197,
      paymentFrequency: "Annual",
      dueDates: "Due November 30; delinquent after November 30. Some counties offer installment plans.",
      reassessmentCycle: "Annual (county assessors update values yearly; factored from 100% market value to 55% of fair market value for primary residential)",
      appealDeadline: "By September 15 to County Board of Equalization (or within 30-45 days of valuation notice)",
      appealDeadlineMonth: 9,
      penaltyRate: "2.5% penalty assessed after November 30; additional 1% per month interest; properties with taxes delinquent for 4+ years sold at tax sale",
      redemptionPeriod: "No statutory redemption after tax sale; property sold at public auction to highest bidder (tax deed state); owner must pay before sale",
      homesteadExemption: "Primary residential: 45% exemption (assessed at 55% of fair market value vs 100% for other property). Low-income abatement and circuit breaker tax credits available.",
      region: "West",
      notes: "Assessment at 55% of fair market value for primary residential is effectively a 45% homestead exemption built into the assessment. Truth-in-taxation process requires public hearings for tax increases. Low effective rate despite growing home values."
    },
    "VA": {
      name: "Virginia",
      abbr: "VA",
      effectiveRate: 0.8,
      assessmentRatio: 100.0,
      medianHomeTax: 2800,
      paymentFrequency: "Semi-Annual",
      dueDates: "Varies by locality; most common: June 5 and December 5. Some localities: May 15 and November 15.",
      reassessmentCycle: "Every 1-6 years depending on locality (cities over 30,000: every 2 years; counties over 50,000: every 4 years; smaller jurisdictions: up to every 6 years)",
      appealDeadline: "Varies by locality; typically within 30 days of assessment notice to local Board of Equalization (usually February-April for reassessment years)",
      appealDeadlineMonth: 3,
      penaltyRate: "10% penalty on delinquent taxes; plus 10% annual interest. Varies by locality.",
      redemptionPeriod: "No standard statutory redemption; property may be sold after judicial proceedings. Owner may pay before sale.",
      homesteadExemption: "Localities may exempt up to $5,000 assessed value. Elderly (65+) and disabled tax relief/exemption varies significantly by locality. Some localities offer tax deferral programs.",
      region: "Southeast",
      notes: "Assessment at 100% of fair market value. Independent cities and counties set their own rates. Wide variation in rates across the state (NOVA high, rural areas low). Dillon Rule state but localities have significant taxing authority. Car tax partially eliminated by state."
    },
    "VT": {
      name: "Vermont",
      abbr: "VT",
      effectiveRate: 1.83,
      assessmentRatio: 100.0,
      medianHomeTax: 5100,
      paymentFrequency: "Annual",
      dueDates: "Varies by municipality; most towns have due dates between November and March. Some towns offer installments.",
      reassessmentCycle: "No fixed schedule; state encourages reappraisal when Common Level of Appraisal drops below 80% or exceeds 110%",
      appealDeadline: "Within 30 days of lodging of grand list (typically by March); grievance to Board of Listers, then to Board of Civil Authority",
      appealDeadlineMonth: 3,
      penaltyRate: "8% annual interest on delinquent taxes (municipality may set up to 1% per month); collector's fee added",
      redemptionPeriod: "1 year from date of tax sale; owner may redeem by paying taxes, interest, costs, and 12% per annum premium",
      homesteadExemption: "No traditional exemption. Income-sensitive education tax rate: property tax adjusted based on household income (2.55% of income used for education tax liability). Effectively limits school tax burden based on ability to pay.",
      region: "New England",
      notes: "Unique income-sensitivity feature adjusts education property tax based on household income. Two-rate system: education tax (statewide) and municipal tax (local). High effective rate reflects heavy reliance on property tax for education funding."
    },
    "WA": {
      name: "Washington",
      abbr: "WA",
      effectiveRate: 0.84,
      assessmentRatio: 100.0,
      medianHomeTax: 4071,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due April 30; second half due October 31. Full payment option by April 30.",
      reassessmentCycle: "Annual (physical inspection every 4-6 years; annual statistical adjustments)",
      appealDeadline: "By July 1 (or within 60 days of value change notice) to County Board of Equalization",
      appealDeadlineMonth: 7,
      penaltyRate: "3% penalty after due date; additional 8% penalty after June 1; 12% annual interest on delinquent taxes",
      redemptionPeriod: "No statutory redemption after tax foreclosure sale; property may be sold after 3 years of delinquency; owner may pay before sale",
      homesteadExemption: "No general homestead exemption. Senior/disabled property tax exemption/deferral for income under $75,000 (exempts varying levels of regular levies). Primary residence protected up to $125,000 from creditors.",
      region: "Pacific",
      notes: "No state income tax; property tax is major revenue source. 1% annual levy growth limit (Initiative 747). Levy lid limits overall growth. State levy is $2.70 per $1,000 assessed value for school funding. High home values in Seattle area drive significant tax bills."
    },
    "WI": {
      name: "Wisconsin",
      abbr: "WI",
      effectiveRate: 1.61,
      assessmentRatio: 100.0,
      medianHomeTax: 4120,
      paymentFrequency: "Semi-Annual",
      dueDates: "Full payment due January 31; or installments: first by January 31, second by March 31, third by May 31 (varies by municipality; some allow 2 or 3 installments)",
      reassessmentCycle: "No fixed statewide cycle; DOR maintains equalized values. Municipalities reassess as needed; some annually, some every 5-10 years. State equalization adjusts annually.",
      appealDeadline: "By first Monday in May (for assessment roll) to Board of Review; then within 60 days to Circuit Court",
      appealDeadlineMonth: 5,
      penaltyRate: "1.5% per month (18% annually) on delinquent taxes; additional collection fees and publication costs",
      redemptionPeriod: "2 years from date of tax certificate issuance; owner may redeem by paying certificate amount plus interest",
      homesteadExemption: "No assessment exemption. Homestead Credit: income-based tax credit for homeowners and renters; maximum credit varies by income. First Dollar Credit reduces property tax by small amount for all improved parcels.",
      region: "Midwest",
      notes: "State levy limits cap annual increases. DOR equalizes assessments across municipalities for fair tax distribution. Heavy reliance on property tax for school and local government funding. Among the higher effective rates nationally."
    },
    "WV": {
      name: "West Virginia",
      abbr: "WV",
      effectiveRate: 0.49,
      assessmentRatio: 60.0,
      medianHomeTax: 835,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due September 1; second half due March 1. Full payment by September 1 with 2.5% discount.",
      reassessmentCycle: "Annual (Property Tax Division reviews and updates values yearly; physical reappraisal on rolling cycle)",
      appealDeadline: "By February 20 to County Commission sitting as Board of Equalization and Review",
      appealDeadlineMonth: 2,
      penaltyRate: "9% interest on delinquent taxes; property published in delinquent list; sold at November tax sale if unpaid",
      redemptionPeriod: "18 months from date of tax sale (right of redemption with 12% annual interest on purchase price)",
      homesteadExemption: "Homestead Exemption: first $20,000 of assessed value for owner-occupied primary residence (available to all homeowners). Senior (65+)/disabled with income under $25,000 get additional exemption.",
      region: "Southeast",
      notes: "Second lowest median property tax in the US. Assessment at 60% of market value. Class I (tangible personal property) and Class II (residential owner-occupied) at 60%. Low home values combined with reasonable rates keep bills very low."
    },
    "WY": {
      name: "Wyoming",
      abbr: "WY",
      effectiveRate: 0.55,
      assessmentRatio: 9.5,
      medianHomeTax: 1563,
      paymentFrequency: "Semi-Annual",
      dueDates: "First half due September 1 (delinquent November 10); second half due March 1 (delinquent May 10)",
      reassessmentCycle: "Annual (county assessors value all property each year)",
      appealDeadline: "By the fourth Monday in May to County Board of Equalization; then to State Board of Equalization",
      appealDeadlineMonth: 5,
      penaltyRate: "3% penalty per month on delinquent taxes (maximum 18%); plus interest at 15% per annum after 4 months",
      redemptionPeriod: "4 years from date of tax sale (longest in the nation); owner must pay all taxes, costs, penalties, and interest",
      homesteadExemption: "No standard homestead exemption. Tax refund program for low-income residents (income under $31,500): state refunds portion of property tax. Veterans exemption: $3,000 of assessed value ($31,579 market value).",
      region: "West",
      notes: "No state income tax. Assessment ratio is 9.5% for residential; 11.5% for commercial/industrial. Low assessment ratio combined with moderate mill rates produces low effective rates. Mineral property (oil, gas, coal) taxed at higher assessment ratios. 4-year redemption period is longest in US."
    }
  };

  var MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  /* ---- HELPERS ---- */
  function stateSlug(name) {
    return name.toLowerCase().replace(/\s+/g, "-");
  }

  function rateToColor(rate) {
    var min = 0.27, max = 2.23;
    var t = Math.max(0, Math.min(1, (rate - min) / (max - min)));
    var r, g, b;
    if (t < 0.5) {
      var t2 = t * 2;
      r = Math.round(34 + t2 * (234 - 34));
      g = Math.round(197 + t2 * (179 - 197));
      b = Math.round(94 + t2 * (8 - 94));
    } else {
      var t2 = (t - 0.5) * 2;
      r = Math.round(234 + t2 * (239 - 234));
      g = Math.round(179 - t2 * 179);
      b = Math.round(8 + t2 * (68 - 8));
    }
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  /* ---- MAIN INIT ---- */
  document.addEventListener("DOMContentLoaded", function () {

    /* ======== TABLE ======== */
    var tableEl = document.getElementById("kestrel-summary-table");
    var tbody = document.getElementById("kestrel-table-body");
    var searchInput = document.getElementById("kestrel-table-search");
    var noResults = document.getElementById("kestrel-no-results");

    if (tableEl && tbody) {
      // Build rows from STATE_DATA
      var sortedKeys = Object.keys(STATE_DATA).sort(function (a, b) {
        return STATE_DATA[a].name.localeCompare(STATE_DATA[b].name);
      });

      sortedKeys.forEach(function (abbr) {
        var d = STATE_DATA[abbr];
        var tr = document.createElement("tr");
        tr.setAttribute("data-state", abbr);
        tr.setAttribute("data-region", d.region);
        tr.setAttribute("data-rate", d.effectiveRate);

        tr.innerHTML =
          '<td><a href="/states/' + stateSlug(d.name) + '">' + d.name + "</a></td>" +
          "<td>" + d.effectiveRate + "%</td>" +
          "<td>$" + d.medianHomeTax.toLocaleString() + "</td>" +
          "<td>" + d.assessmentRatio + "%</td>" +
          "<td>" + d.paymentFrequency + "</td>" +
          '<td class="hide-mobile">' + d.dueDates + "</td>";

        tbody.appendChild(tr);
      });

      // Sort
      var headers = tableEl.querySelectorAll("th");
      headers.forEach(function (th, idx) {
        th.addEventListener("click", function () {
          var rows = Array.from(tbody.querySelectorAll("tr"));
          var current = th.getAttribute("aria-sort");
          headers.forEach(function (h) { h.setAttribute("aria-sort", "none"); });
          var dir = current === "ascending" ? "descending" : "ascending";
          th.setAttribute("aria-sort", dir);
          rows.sort(function (a, b) {
            var av = a.children[idx].textContent.trim();
            var bv = b.children[idx].textContent.trim();
            var an = parseFloat(av.replace(/[$,%]/g, ""));
            var bn = parseFloat(bv.replace(/[$,%]/g, ""));
            if (!isNaN(an) && !isNaN(bn)) {
              return dir === "ascending" ? an - bn : bn - an;
            }
            return dir === "ascending" ? av.localeCompare(bv) : bv.localeCompare(av);
          });
          rows.forEach(function (r) { tbody.appendChild(r); });
        });
      });

      // Search
      var activeRegion = "all";

      function filterTable() {
        var q = searchInput ? searchInput.value.toLowerCase() : "";
        var visible = 0;
        tbody.querySelectorAll("tr").forEach(function (row) {
          var name = row.querySelector("td").textContent.toLowerCase();
          var nameMatch = !q || name.includes(q);
          var regionMatch = activeRegion === "all" || row.dataset.region === activeRegion;
          row.style.display = nameMatch && regionMatch ? "" : "none";
          if (nameMatch && regionMatch) visible++;
        });
        if (noResults) noResults.style.display = visible ? "none" : "block";
      }

      if (searchInput) {
        searchInput.addEventListener("input", filterTable);
      }

      // Region chips
      document.querySelectorAll(".kestrel-chip[data-region]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          document.querySelectorAll(".kestrel-chip").forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          activeRegion = chip.dataset.region;
          filterTable();
        });
      });
    }

    /* ======== MAP ======== */
    var mapContainer = document.getElementById("kestrel-map-container");
    var mapTooltip = document.getElementById("kestrel-map-tooltip");

    if (mapContainer) {
      fetch("https://pointpivot.github.io/kestrel-property-tax/us-map.svg")
        .then(function (res) { return res.text(); })
        .then(function (svgText) {
          mapContainer.innerHTML = svgText;

          // Color states
          mapContainer.querySelectorAll(".state").forEach(function (el) {
            var abbr = el.id;
            var data = STATE_DATA[abbr];
            if (data) {
              el.style.fill = rateToColor(data.effectiveRate);
              el.setAttribute("tabindex", "0");
              el.setAttribute("role", "button");
              el.setAttribute("aria-label", data.name + ": " + data.effectiveRate + "% effective rate");
            }
          });

          // Tooltip + click
          mapContainer.querySelectorAll(".state").forEach(function (el) {
            function showTip(e) {
              var data = STATE_DATA[el.id];
              if (!data || !mapTooltip) return;
              mapTooltip.innerHTML =
                "<strong>" + data.name + "</strong><br>" +
                "Effective Rate: " + data.effectiveRate + "%<br>" +
                "Median Tax: $" + data.medianHomeTax.toLocaleString() + "<br>" +
                "Due: " + data.dueDates;
              mapTooltip.classList.add("visible");
              var rect = mapContainer.getBoundingClientRect();
              var x, y;
              if (e.type === "focus") {
                var elRect = el.getBoundingClientRect();
                x = elRect.left + elRect.width / 2 - rect.left;
                y = elRect.top - rect.top - 10;
              } else {
                x = e.clientX - rect.left + 15;
                y = e.clientY - rect.top - 10;
              }
              mapTooltip.style.left = Math.min(x, rect.width - 230) + "px";
              mapTooltip.style.top = Math.max(0, y) + "px";
            }
            function hideTip() {
              if (mapTooltip) mapTooltip.classList.remove("visible");
            }
            el.addEventListener("mouseenter", showTip);
            el.addEventListener("mousemove", showTip);
            el.addEventListener("mouseleave", hideTip);
            el.addEventListener("focus", showTip);
            el.addEventListener("blur", hideTip);
            el.addEventListener("click", function () {
              var data = STATE_DATA[el.id];
              if (data) window.location.href = "/states/" + stateSlug(data.name);
            });
            el.addEventListener("keydown", function (e) {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                var data = STATE_DATA[el.id];
                if (data) window.location.href = "/states/" + stateSlug(data.name);
              }
            });
          });
        })
        .catch(function (err) {
          console.error("Failed to load US map SVG:", err);
        });
    }

    /* ======== CALCULATOR ======== */
    var calcState = document.getElementById("kestrel-calc-state");
    var calcValue = document.getElementById("kestrel-calc-value");
    var calcType = document.getElementById("kestrel-calc-type");
    var calcAnnual = document.getElementById("kestrel-calc-annual");
    var calcMonthly = document.getElementById("kestrel-calc-monthly");
    var calcRatio = document.getElementById("kestrel-calc-ratio");

    if (calcState && calcValue) {
      var sortedCalc = Object.keys(STATE_DATA).sort(function (a, b) {
        return STATE_DATA[a].name.localeCompare(STATE_DATA[b].name);
      });
      sortedCalc.forEach(function (abbr) {
        var opt = document.createElement("option");
        opt.value = abbr;
        opt.textContent = STATE_DATA[abbr].name;
        calcState.appendChild(opt);
      });

      function updateCalc() {
        var val = parseFloat(calcValue.value) || 0;
        var data = STATE_DATA[calcState.value];
        if (!data) return;
        var annual = Math.round(val * data.effectiveRate / 100);
        var monthly = Math.round(annual / 12);
        if (calcAnnual) calcAnnual.textContent = "$" + annual.toLocaleString();
        if (calcMonthly) calcMonthly.textContent = "$" + monthly.toLocaleString();
        if (calcRatio) calcRatio.textContent = data.assessmentRatio + "%";
      }

      calcValue.addEventListener("input", updateCalc);
      calcState.addEventListener("change", updateCalc);
      if (calcType) calcType.addEventListener("change", updateCalc);
    }

  }); // end DOMContentLoaded
})();
