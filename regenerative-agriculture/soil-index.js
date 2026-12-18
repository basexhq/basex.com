// Self-contained directory. Isolate controls from BaseX page styles.
(() => {
const directoryRoot=document.querySelector('#soil-index').attachShadow({mode:'open'})
const records=[
  [
    "ISO",
    "ISO 10694 · Organic and total carbon",
    "International",
    "Measurement",
    "Lab method",
    "Dry combustion",
    "Measures carbon in a prepared sample. Check carbonate handling and the current edition. The ISO listing is public and full text may require payment.",
    "https://www.iso.org/standard/18782.html"
  ],
  [
    "ISO",
    "ISO 23400 · Mineral soil stocks",
    "International",
    "Measurement",
    "Guidance",
    "Field sampling",
    "Covers field-scale organic carbon and nitrogen stocks and changes in mineral soils. The full standard may require payment.",
    "https://www.iso.org/standard/75431.html"
  ],
  [
    "FAO",
    "GSOC · Soil organic carbon monitoring",
    "International",
    "Measurement",
    "Guidance",
    "Field sampling",
    "A practical protocol for measuring, monitoring, reporting and verifying changes in soil organic carbon on agricultural land. See the annexes for sampling and preparation.",
    "https://www.fao.org/fileadmin/user_upload/GSP/MRV/GSP_MRV_Protocol_A4_EN_002.pdf"
  ],
  [
    "Australia · Clean Energy Regulator",
    "Soil sampling pocket guide",
    "Australia",
    "Measurement",
    "Guidance",
    "Field sampling",
    "Field instructions for collecting and handling cores under Australian rules. Follow the applicable project sampling plan.",
    "https://cer.gov.au/document/soil-sampling-pocket-guide-sampling-technicians"
  ],
  [
    "Verra · VCS",
    "VM0042 · Improved Agricultural Land Management",
    "International",
    "Soil gains",
    "Active",
    "Measurement + models",
    "Version 2.2 covers tillage, cover crops, grazing and nutrient management. Separate soil removals from changes in farm emissions. Check model validation and remeasurement rules for the chosen approach.",
    "https://verra.org/methodologies/vm0042-improved-agricultural-land-management-v2-2/"
  ],
  [
    "Gold Standard",
    "Soil Organic Carbon Framework",
    "International",
    "Soil gains",
    "Framework",
    "Multiple approaches",
    "Start with the framework, then select an activity module below. Check the Paris alignment timetable for the relevant vintage before relying on a module.",
    "https://globalgoals.goldstandard.org/standards/402_V1.0_LUF_AGR_FM_Soil-Organic-Carbon-Framework-Methodolgy.pdf"
  ],
  [
    "Climate Action Reserve",
    "US Soil Enrichment Protocol",
    "United States",
    "Soil gains",
    "Under revision",
    "Measurement + models",
    "Version 1.1 covers agricultural management changes. Read the current errata and model requirements alongside the protocol. The Reserve lists this version for submissions during revision.",
    "https://climateactionreserve.org/how/protocols/ncs/soil-enrichment/"
  ],
  [
    "BCarbon",
    "Soil Carbon Protocol",
    "Check protocol",
    "Soil gains",
    "Published",
    "Measurement",
    "Version 2.0 takes a measurement-based approach to changes in soil organic carbon. Compare sampling design, timing and requirements for protecting other soil functions.",
    "https://bcarbon.org/soil-carbon"
  ],
  [
    "Regen Registry",
    "Ecometric · Soil Organic Carbon Estimation",
    "Check protocol",
    "Soil gains",
    "Published",
    "Remote sensing + samples",
    "Multispectral imagery and soil samples train a neural network to estimate stock changes in cropland and managed grassland. Ground samples remain part of the method. Pair it with the applicable credit class.",
    "https://registry.regen.network/methodology/soil-organic-carbon-estimation-in-regenerative-cropping-managed-grassland-ecosystems"
  ],
  [
    "Australia · ACCU Scheme",
    "Estimating Soil Organic Carbon · 2021",
    "Australia",
    "Soil gains",
    "Published",
    "Measurement + models",
    "The method offers sampling alone or a hybrid of measurements and models. The hybrid route can reduce sample numbers. Review the regulator’s guide for sampling design and uncertainty.",
    "https://cer.gov.au/document/understanding-your-soil-carbon-project-simple-method-guide"
  ],
  [
    "Verra · VCS",
    "VM0032 · Fire and grazing management",
    "International",
    "Soil gains",
    "Active",
    "Grassland accounting",
    "Adjust grazing density or prescribed fire on uncultivated grassland. The methodology allows soil sequestration and methane reductions. Check which benefit the project actually claims.",
    "https://verra.org/methodologies/vm0032-methodology-for-the-adoption-of-sustainable-grasslands-through-adjustment-of-fire-and-grazing-v1-0/"
  ],
  [
    "Regen Registry",
    "CarbonPlus · Grazing systems",
    "Australia",
    "Soil gains",
    "Published",
    "Grazing protocol",
    "This credit class covers regenerative grassland management and co-benefits. Check the Australian eligibility criteria and accompanying methodology for approved grazing activities.",
    "https://www.registry.regen.network/crediting-protocols/carbonplus-grasslands"
  ],
  [
    "Label bas-carbone",
    "Grandes Cultures",
    "France",
    "Soil gains",
    "Published",
    "Cropland accounting",
    "French arable farms can combine soil carbon storage with reductions in cultivation emissions. Look for separate figures for each in the project assessment.",
    "https://agriculture.gouv.fr/les-methodes-agricoles-du-label-bas-carbone"
  ],
  [
    "Label bas-carbone",
    "Haies",
    "France",
    "Soil gains",
    "Published",
    "Multiple carbon pools",
    "Sustainable hedgerow management counts both biomass and soil. Ask how much of the total comes from soil beneath the hedges.",
    "https://label-bas-carbone.ecologie.gouv.fr/la-methode-haies"
  ],
  [
    "Stichting Nationale Koolstofmarkt",
    "Blijvend grasland · Permanent grassland",
    "Netherlands",
    "Soil gains",
    "Published",
    "Grassland accounting",
    "Dutch rules for estimating carbon stored in soil under permanent grassland. Check the baseline land use and duration of the grassland commitment.",
    "https://nationaleco2markt.nl/wp-content/uploads/2023/06/Methodedocument-blijvend-grasland_vastgesteld-230123.pdf"
  ],
  [
    "Stichting Nationale Koolstofmarkt",
    "Akkerbouw · Arable farming",
    "Netherlands",
    "Soil gains",
    "Published",
    "Cropland accounting",
    "Dutch method for soil carbon storage on arable land. Check how crop rotation and management history enter the calculation.",
    "https://nationaleco2markt.nl/wp-content/uploads/2022/06/DEF-methodedocument-koolstofcertificatenakkerbouw-23-6-22_Schoon.pdf"
  ],
  [
    "European Union · CRCF",
    "Agriculture and agroforestry on mineral soils",
    "European Union",
    "Soil gains",
    "Adopted rules",
    "Certification",
    "The Commission adopted this certification methodology in July 2026. Check recognition of the certification scheme and the unit type before assuming a project can issue tradable credits.",
    "https://climate.ec.europa.eu/news-other-reads/news/commission-adopts-certification-methodologies-carbon-farming-under-crcf-regulation-2026-07-10_en?prefLang=hu"
  ],
  [
    "Plan Vivo · PV Climate",
    "PT001 · SHAMBA",
    "International",
    "Soil gains",
    "Tool",
    "Modelling",
    "Smallholder agroforestry and conservation agriculture use RothC within SHAMBA to compare soil carbon under different management scenarios. Projects need an applicable Plan Vivo methodology.",
    "https://www.planvivo.org/projects/certify-a-project/pvclimate/methodologies/approved-tools"
  ],
  [
    "Premium T-VER",
    "T-VER-P-TOOL-01-06 · Soil carbon stock change",
    "Thailand",
    "Soil gains",
    "Tool",
    "Stock changes",
    "This calculation tool accounts for land use and management changes. Check which forestry or agricultural project method permits its use.",
    "https://ghgreduction.tgo.or.th/en/premium-t-ver-methodology/calculation-tools/forestry-and-agriculture-project/download/6359/3680/31.html"
  ],
  [
    "Regen Registry",
    "AEI · Regenerative soil organic carbon",
    "Check protocol",
    "Soil gains",
    "Public comment",
    "Proposal",
    "Covers rangelands, grasslands, agriculture and conservation lands. The registry record shows public comment. Approval for new projects remains unconfirmed.",
    "https://registry.regen.network/crediting-protocols/aei-regenerative-soil-organic-carbon-methodology-for-rangeland-grassland-agricultural-and-conservation-lands"
  ],
  [
    "Regen Registry",
    "Ruuts · Regenerative grazing",
    "Check protocol",
    "Soil gains",
    "Submitted",
    "Proposal",
    "Proposed credit class for soil carbon monitoring and ecological co-benefits including water infiltration. The registry lists an initial submission.",
    "https://www.registry.regen.network/crediting-protocols/ruuts-credit-class-for-soil-carbon-sequestration-through-regenerative-grazing"
  ],
  [
    "Soil Capital",
    "Regenerative agriculture certificates",
    "Europe",
    "Soil gains",
    "Supply chain",
    "Farm accounting",
    "Farmers document progress for corporate supply chains. Soil Capital distinguishes these certificates from offsets. Check the buyer’s claim and carbon allocation rules.",
    "https://www.soilcapital.com/news/everything-about-soil-capitals-carbon-certificates"
  ],
  [
    "Gold Standard",
    "402.2 · Pulp and paper soil improvers",
    "International",
    "Soil gains",
    "Module",
    "Activity rules",
    "Organic amendments derived from pulp and paper mill sludge. Read this activity module with the SOC framework. Verify vintage eligibility under the Paris alignment rules.",
    "https://globalgoals.goldstandard.org/standards/402.2_v1.0_LUF_AGR_AM_SOC-Module-Pulp-and-paper.pdf"
  ],
  [
    "Gold Standard",
    "402.3 · Biostimulants",
    "International",
    "Soil gains",
    "Module",
    "Activity rules",
    "Use of biostimulants for soil revitalisation. Read this activity module with the SOC framework. Verify vintage eligibility under the Paris alignment rules.",
    "https://globalgoals.goldstandard.org/standards/402.3_V1.0_LUF_AGR_AM_SOC-Module-Biostimulants.pdf"
  ],
  [
    "Gold Standard",
    "402.4 · Zero tillage",
    "International",
    "Soil gains",
    "Module",
    "Activity rules",
    "A change to zero tillage on eligible fields. Read this activity module with the SOC framework. Verify vintage eligibility under the Paris alignment rules.",
    "https://globalgoals.goldstandard.org/standards/402.4_V1.0_LUF_AGR_AM_SOC-Module-Zero-Tillage.pdf"
  ],
  [
    "Gold Standard",
    "402.5 · Managed pastures",
    "International",
    "Soil gains",
    "Module",
    "Activity rules",
    "Management changes that increase carbon stocks in pasture soils. Read this activity module with the SOC framework. Verify vintage eligibility under the Paris alignment rules.",
    "https://globalgoals.goldstandard.org/standards/402.5_V1.0_LUF_AGR_AM_SOC-Module-Managed-Pastures.pdf"
  ],
  [
    "Gold Standard",
    "402.6 · Cover crops",
    "International",
    "Soil gains",
    "Module",
    "Activity rules",
    "Cover cropping to build soil carbon between main crops. Read this activity module with the SOC framework. Verify vintage eligibility under the Paris alignment rules.",
    "https://globalgoals.goldstandard.org/standards/402.6_V1.0_LUF_AGR_AM_SOC-Module-Cover-Crops.pdf"
  ],
  [
    "Climate Action Reserve",
    "US Grassland Protocol",
    "United States",
    "Avoided loss",
    "Published",
    "Conversion risk",
    "Protect grassland against conversion to cropland. The baseline is the expected loss if conversion went ahead.",
    "https://climateactionreserve.org/how/protocols/ncs/grassland/"
  ],
  [
    "Climate Action Reserve",
    "Canada Grassland Protocol",
    "Canada",
    "Avoided loss",
    "Under revision",
    "Conversion risk",
    "Version 1.0 addresses conversion to cropland in Canada. The Reserve lists it for submission while revising the protocol.",
    "https://climateactionreserve.org/how/protocols/ncs/canada-grassland/"
  ],
  [
    "IUCN UK Peatland Programme",
    "Peatland Code",
    "United Kingdom",
    "Wetlands",
    "Published",
    "Peat condition",
    "Restoring degraded peat can slow ongoing emissions. Compare the projected emissions in the damaged and restored states before treating any benefit as a removal.",
    "https://www.iucn-uk-peatlandprogramme.org/peatland-code"
  ],
  [
    "Verra · VCS",
    "VM0036 · Temperate peatlands",
    "International",
    "Wetlands",
    "Active",
    "Water table + vegetation",
    "Rewetting drained temperate peatlands reduces emissions. The method uses vegetation and site conditions to estimate greenhouse gas fluxes.",
    "https://verra.org/methodologies/vm0036-methodology-for-rewetting-drained-temperate-peatlands-v1-0/"
  ],
  [
    "Verra · VCS",
    "VM0033 · Tidal wetlands and seagrass",
    "International",
    "Wetlands",
    "Active",
    "Coastal accounting",
    "Restoring tidal ecosystems can build soil and sediment carbon. Check the boundaries for biomass, sediments and changes in other greenhouse gases.",
    "https://verra.org/methodologies/vm0033-methodology-for-tidal-wetland-and-seagrass-restoration-v2-1/"
  ],
  [
    "European Union · CRCF",
    "Peatlands and other organic soils",
    "European Union",
    "Wetlands",
    "Adopted rules",
    "Certification",
    "EU rules cover rewetting and restoration of organic soils. Check the applicable unit and recognised certification scheme for the site.",
    "https://climate.ec.europa.eu/news-other-reads/news/commission-adopts-certification-methodologies-carbon-farming-under-crcf-regulation-2026-07-10_en?prefLang=hu"
  ],
  [
    "MoorFutures",
    "Peatland rewetting",
    "Germany",
    "Wetlands",
    "Published",
    "Peat emissions",
    "Regional German peatland projects estimate the emissions saved through rewetting. Check the regional project documentation and crediting period.",
    "https://www.moorfutures.de/faq"
  ],
  [
    "Verra · VCS",
    "VM0044 · Biochar utilisation",
    "International",
    "Biochar",
    "Published",
    "Product accounting",
    "Version 1.2 covers both soil and non-soil uses. Identify the end use and check production emissions before assigning the removal to farmland.",
    "https://verra.org/methodologies/vm0044-biochar-utilization-in-soil-and-non-soil-applications-v1-2/"
  ],
  [
    "Puro.earth",
    "Biochar methodology",
    "International",
    "Biochar",
    "Published",
    "Product accounting",
    "Tracks carbon stabilised in biochar through production and eligible use. Look for evidence of final application and net lifecycle emissions.",
    "https://puro.earth/methodologies/biochar/"
  ],
  [
    "Carbon Standards International",
    "Global Biochar C-Sink",
    "International",
    "Biochar",
    "Published",
    "Chain of custody",
    "Tracks the carbon sink from biochar production through its final use. Check the biochar batch, storage location and deductions.",
    "https://www.carbon-standards.com/en/standards/global-biochar-c-sink/"
  ],
  [
    "Carbon Standards International",
    "Global Artisan C-Sink",
    "International",
    "Biochar",
    "Published",
    "Chain of custody",
    "Specific rules for small-scale artisanal biochar production. Check approved production systems, monitoring and final incorporation.",
    "https://www.carbon-standards.com/docs/transfer/36_400EN.pdf"
  ],
  [
    "Climate Action Reserve",
    "US and Canada Biochar Protocol",
    "US & Canada",
    "Biochar",
    "Under revision",
    "Product accounting",
    "The Reserve lists version 1.0 while developing 1.1. Check the approved feedstocks and end uses for the proposed installation.",
    "https://climateactionreserve.org/how/protocols/ncs/biochar/"
  ],
  [
    "Isometric",
    "Biochar Production and Storage",
    "International",
    "Biochar",
    "Published",
    "Product accounting",
    "Version 1.4 documents carbon removal through biochar. Check the applicable storage module and whether a later protocol version governs the project.",
    "https://registry.isometric.com/protocol/biochar/1.4"
  ],
  [
    "European Union · CRCF",
    "Biochar carbon removal",
    "European Union",
    "Biochar",
    "Adopted rules",
    "Certification",
    "The EU treats biochar under permanent removal rules. Select the biochar methodology on the Commission page to check permitted uses.",
    "https://climate.ec.europa.eu/areas-action/carbon-removals-and-carbon-farming/certification-methodologies_en?prefLang=ltcarbon-farming"
  ],
  [
    "Verra · VCS",
    "VM0017 · Sustainable agricultural land management",
    "International",
    "Soil gains",
    "Inactive",
    "Legacy method",
    "Verra inactivated this method in March 2023. Consult VM0042 for current agricultural management options.",
    "https://verra.org/methodologies/vm0017-adoption-of-sustainable-agricultural-land-management-v1-0/"
  ],
  [
    "Verra · VCS",
    "VM0026 · Sustainable grassland management",
    "International",
    "Soil gains",
    "Inactive",
    "Legacy method",
    "Verra consolidated its grassland methods. Review the specific applicability conditions of VM0032 and VM0042 for new projects.",
    "https://verra.org/methodologies/vm0026-methodology-for-sustainable-grassland-management-sgm-v1-0/"
  ],
  [
    "Verra · VCS",
    "VM0027 · Tropical peatlands",
    "International",
    "Wetlands",
    "Inactive",
    "Legacy method",
    "This rewetting methodology is inactive. The scope of VM0036 is temperate peatland.",
    "https://verra.org/methodologies/vm0027-methodology-for-rewetting-drained-tropical-peatlands-v1-0/"
  ],
  [
    "ACR",
    "Avoided conversion of grasslands and shrublands",
    "United States",
    "Avoided loss",
    "Inactive",
    "Legacy method",
    "ACR marks this avoided-conversion methodology inactive. It remains useful for interpreting older project documentation.",
    "https://acrcarbon.org/methodology/avoided-conversion-of-grasslands-and-shrublands-to-crop-production/"
  ],
  [
    "Alberta",
    "Conservation Cropping Protocol",
    "Canada",
    "Soil gains",
    "Expired",
    "Legacy method",
    "The Alberta conservation cropping crediting period ended in December 2021. Read this for historical tillage and soil carbon claims.",
    "https://www.alberta.ca/agricultural-carbon-offsets-conservation-cropping-protocol"
  ],
  [
    "Gold Standard",
    "402.1 · Improved tillage practices",
    "International",
    "Soil gains",
    "Withdrawn",
    "Legacy module",
    "The historical tillage document is marked withdrawn. Module 402.4 addresses zero tillage specifically.",
    "https://globalgoals.goldstandard.org/standards/402.1_V0.9_LUF_AGR_AM_Increasing-Soild-Carbon-Through-Improved-Tillage-Practices_Withdrawn.pdf"
  ]
]
directoryRoot.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;color:#173d33;background:#fcfcf8;font:16px/1.5 Arial,sans-serif}main,header,footer{width:min(92%,1190px);margin:auto}header,nav,.bar,.filters,footer,.title{display:flex;align-items:center;gap:14px}header,footer,.bar{justify-content:space-between}header{height:78px;border-bottom:1px solid #ccd6cb}.title{font-weight:bold;font-size:20px;letter-spacing:-.7px;gap:9px}button,select,input{font:inherit;background:white;color:inherit;cursor:pointer;border:1px solid #c7d1c7;padding:11px 16px;border-radius:8px;font-size:15px}button:hover,select:hover{border-color:#31634c;background:#eef4ed}button.primary{background:#174b3b;color:white;display:flex;align-items:center;gap:10px}button.primary:hover{background:#25674d}#about,#reset{border:0;background:none;text-decoration:underline;text-underline-offset:4px}section{display:grid;grid-template-columns:54% 46%;align-items:center;padding:36px 0 38px}h1,h2{font:normal clamp(52px,5.8vw,82px)/.99 Georgia;letter-spacing:-.055em;margin:16px 0 18px}h2{font-size:36px}.kicker,.heads{font:600 12px/1.5 monospace;letter-spacing:1.4px;text-transform:uppercase;color:#48735c}section p{font-size:18px;max-width:510px;color:#496358;margin:0}#art{width:100%;display:block}.bar{border-bottom:1px solid #c9d3ca;gap:4px}.tabs{display:flex;gap:30px;overflow:auto}.tabs button{white-space:nowrap;border:none;border-radius:0;background:none;padding:13px 0;font-weight:600;color:#64726c;border-bottom:3px solid transparent}.tabs .on{border-color:#166343;color:#125637}.tabs button:hover{color:#173d33}small{font-size:14px;color:#5c7066}#count{white-space:nowrap}.filters{padding:20px 0;gap:10px;flex-wrap:wrap}label{flex:1;position:relative;min-width:210px}label svg{position:absolute;top:13px;left:15px}input{width:100%;cursor:text;padding-left:44px}select{appearance:none;padding-right:37px;background:white url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='8'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%23253d33' fill='none'/%3E%3C/svg%3E\") no-repeat right 14px center;max-width:220px}.row{display:grid;grid-template-columns:23% 36% 18% 19% 4%;align-items:center;padding:21px 18px;gap:0}.row>*{padding-right:12px}.heads{background:#e9efe7;border-radius:6px;padding-block:12px;color:#415d50}details{border-bottom:1px solid #d8ded5}summary{cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}summary:hover,details[open]{background:#f3f6ee}.pill{font-size:14px;background:#e1f0e3;border-radius:20px;padding:5px 11px;justify-self:start}.other{background:#eeeae0;color:#715331}.old{background:#eaeaea;color:#555}.plus{text-align:right;font-size:23px;font-weight:normal;padding:0}details[open] .plus{font-size:0}details[open] .plus:after{content:'−';font-size:23px}.info{padding:0 6% 23px calc(23% + 10px);max-width:1020px}.info p{margin:8px 0 12px}a{color:#176041;text-underline-offset:4px}footer{padding:30px 0 52px}dialog{border:none;border-radius:14px;color:inherit;max-width:min(92%,620px);padding:30px}dialog::backdrop{background:#102b2588}#close{float:right}#empty{padding:34px 0;text-align:center}\n@media(max-width:800px){section{grid-template-columns:1fr;padding:28px 0 14px}#art{max-width:430px;margin:10px auto 0}.tabs{gap:22px}.bar{align-items:start;flex-direction:column}.tabs{max-width:100%}#count{padding:6px 0}.heads{display:none}.row{grid-template-columns:1fr auto 26px;padding:16px 3px;gap:5px}.row b,.row span:nth-child(2){grid-column:1/3}.row b{font-size:14px;color:#51735e}.plus{grid-column:3;grid-row:1/4}.row span:nth-child(3){font-size:14px}.pill{font-size:13px}label{flex-basis:100%}select{flex:1;min-width:0;font-size:14px;padding-left:9px}.filters{gap:6px}.info{padding:6px 10px 20px}.title{font-size:16px}header,nav{gap:6px}header button{font-size:14px;padding:9px}header button svg{display:none}header{height:66px}section p{font-size:16px}footer{align-items:start;flex-direction:column}h1{font-size:clamp(43px,10vw,66px)}}\n:host{display:block;font:16px/1.5 Inter,Arial,sans-serif;color:#173d33}header,footer{width:100%}.tabs{gap:18px}button.primary{white-space:nowrap}.row>*{overflow-wrap:anywhere}@media(max-width:950px){.bar{flex-wrap:wrap}.tabs{max-width:100%}}@media(max-width:520px){.filters select{flex:1 1 100%;max-width:none}header strong{font-size:14px}header button{padding:7px}}</style><header><strong>Soil Carbon Index</strong><nav><button id=about>Guide</button><button class=primary id=csv><svg width=18 height=18 viewBox=\"0 0 18 18\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.6\"><path d=\"M9 1v11m-5-5 5 5 5-5M2 12v4h14v-4\"/></svg>Export CSV</button></nav></header><div class=bar><div class=tabs id=tabs></div><small id=count aria-live=polite></small></div>\n<div class=filters><label><svg width=20 height=20 stroke=\"#547064\" stroke-width=1.8 fill=none><circle cx=8 cy=8 r=6/><path d=\"m13 13 5 5\"/></svg><input id=q type=search aria-label=\"Search directory\" placeholder=\"Search by name, code or practice\"></label><select id=place aria-label=Geography></select><select id=state aria-label=Status></select><select id=method aria-label=Approach></select></div>\n<div class=\"row heads\"><span>Programme</span><span>Method or protocol</span><span>Geography</span><span>Status / type</span></div><div id=list></div>\n<div id=empty hidden>No entries match these filters.</div><footer><small>Reviewed 18 December 2026 · Select any entry for its source and scope.</small><button id=reset>Clear all filters</button></footer>\n<dialog id=guide><button id=close>Close</button><h2>Reading the index</h2><p>A programme sets the rules for issuing credits. A methodology defines how to calculate the climate benefit. A module or tool supplies one part of that calculation. Each row represents one document or route, so several rows can belong to the same programme.</p>\n<p><b>Soil gains</b> track increases in soil organic carbon (SOC). <b>Avoided loss</b> estimates what would have been released if land use changed. <b>Wetlands</b> include both avoided peat emissions and carbon accumulation. <b>Biochar</b> tracks carbon in a material added to soil.</p>\n<p><b>Published</b> means a document is available. Only an explicit programme listing earns an Active label. Under revision may still allow submissions. A draft, tool or supply chain certificate alone cannot establish eligibility for offsets.</p>\n<p><b>Before comparing tonnes</b>, check the baseline, sampling depth, repeat interval, model validation, uncertainty deductions and who covers carbon losses. A soil carbon percentage alone cannot establish a stock change per hectare.</p>\n<p>This selection focuses on agricultural soils, with related pathways for context. It excludes most forestry methods and private contracts. International entries still have local conditions. Confirm the applicable version, vintage and registration rules with each programme. CSV exports reflect your filters.</p></dialog>\n"

const $=id=>directoryRoot.getElementById(id), fields=['place','state','method'].map($),categories=['All entries','Measurement','Soil gains','Avoided loss','Wetlands','Biochar'];let current=1,shown;
fields.forEach((s,i)=>{s.add(new Option(['All geographies','All statuses','All approaches'][i],''));[...new Set(records.map(r=>r[i+2+(i?1:0)]))].sort().forEach(x=>s.add(new Option(x,x)));s.onchange=render})
$('q').oninput=render
categories.forEach((c,i)=>{let b=document.createElement('button');b.textContent=c;b.onclick=()=>{current=i;render()};$('tabs').append(b)})
function render(){[...$('tabs').children].forEach((b,i)=>{b.className=i==current?'on':'';b.setAttribute('aria-pressed',i==current)})
shown=records.filter(r=>(!current||r[3]==categories[current])&&fields.every((f,i)=>!f.value||f.value==r[[2,4,5][i]])&&$('q').value.trim().toLowerCase().split(/\s+/).every(t=>r.join(' ').toLowerCase().includes(t)))
$('count').textContent=shown.length+' of '+records.length+' entries';$('empty').hidden=shown.length>0;$('csv').disabled=!shown.length;
$('list').innerHTML=shown.map(([p,n,g,c,s,m,d,u])=>`<details><summary class=row><b>${p}</b><span>${n}</span><span>${g}</span><span class="pill ${['Active','Published'].includes(s)?'':['Inactive','Expired','Withdrawn'].includes(s)?'old':'other'}">${s}</span><span class=plus aria-hidden=true>+</span></summary><div class=info><b>${c} · ${m}</b><p>${d}</p><a href="${u}" target=_blank rel=noopener>Official source</a>${p==='Gold Standard'?' &nbsp; <a target=_blank rel=noopener href="https://www.goldstandard.org/publications/paris-agreement-alignment-information">Paris alignment</a>':''}</div></details>`).join('')}
$('reset').onclick=()=>{fields.forEach(f=>f.value='');$('q').value='';current=0;render();$('tabs').scrollLeft=0;$('tabs').scrollIntoView()}
$('about').onclick=()=>$('guide').showModal();$('close').onclick=()=>$('guide').close()
$('csv').onclick=()=>{let a=document.createElement('a');a.download='soil-carbon-index.csv';a.href=URL.createObjectURL(new Blob(['\ufeff', [['Programme','Method','Geography','Category','Status or type','Approach','Scope','Source'],...shown].map(r=>r.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};render()
const panel=document.getElementById('standards');
function showIndex(){if(location.hash==='#standards')panel.open=true}
showIndex()
window.addEventListener('hashchange',showIndex)
let seed=47,rand=()=>((seed=seed*16807%2147483647)/2147483647),svg='<defs><clipPath id="hill"><path d="M6 150 Q75 45 206 65 T399 55 Q498 33 534 138 L534 252 Q421 309 252 278 T6 236Z"/></clipPath></defs><circle cx="357" cy="70" r="52" fill="#f6bd52"/><g clip-path="url(#hill)">'
function path(d,f,s='none',w=1){svg+='<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'}
function dot(x,y,r,c){svg+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
path('M0 10H540V300H0Z','#adc79c')
path('M0 99Q153 26 327 106T540 82V300H0Z','#659366')
path('M0 159Q240 57 540 89V300H0Z','#32694e')
for(let i=0;i<24;i++)path('M'+(210+14*i)+' 79 q-80 25 -120 91','none','#89a959',3)
path('M0 104Q140 50 383 156L540 179V300H0Z','#c4cf69')
for(let i=0;i<24;i++)path('M'+(i*12)+' 94q-63 24 -80 65','none','#839c47',2)
path('M0 137 Q120 104 245 137T540 120V320H0Z','#194936')
path('M0 150 Q120 117 245 150T540 133V320H0Z','#503327')
path('M0 194 Q70 162 217 195T540 178V320H0Z','#955333')
path('M0 228 Q95 197 235 233T540 210V320H0Z','#cb8652')
path('M0 259 Q95 224 235 258T540 239V320H0Z','#e8b679')
for(let i=0;i<1650;i++)dot(rand()*540,145+145*rand(),.2+rand()*1.35,rand()>.53?'#ffdd9b55':'#3b261c44')
function root(x,y,h,w,dx){for(let i=0;i<7;i++){let a=x+dx+rand()*6-3,b=y+h/7;path('M'+x+' '+y+'L'+a+' '+b,'none','#f5d5a1',w*(1-i/8));if(w>.7&&rand()>.36)root(a,b,h*.34,w*.46,(rand()-.5)*7);x=a;y=b}}
for(let i=0;i<34;i++){let x=10+rand()*520;root(x,151-16*Math.sin(x/83),28+rand()*84,1+rand()*1.6,rand()*6-3)}
svg+='</g>'
for(let x=10;x<532;x+=2){let y=138-16*Math.sin(x/83);path('M'+x+' '+y+'l'+(rand()*10-6)+' '+(-3-rand()*17)+'l4 19Z',rand()>.5?'#204f38':'#57783f')}
for(let [x,y,h] of [[113,99,41],[149,100,63],[178,101,32],[441,91,34],[462,90,43]]){path('M'+x+' '+y+'v-'+h,'none','#392f24',3);for(let i=0;i<100;i++){let a=rand()*6.28,b=Math.sqrt(rand());dot(x+Math.sin(a)*b*h*.33,y-h*.75+Math.cos(a)*b*h*.54,3,rand()>.7?'#396d43':'#1d5038')}}
document.getElementById('soil-art').innerHTML=svg

})();
