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
    "Version 2.2 has been active since 21 October 2025. It covers tillage, cover crops, grazing and nutrient management. Apply the corrections and clarifications issued on 11 June 2026 and 14 December 2026. Version 2.1 remains usable. Separate soil removals from changes in farm emissions, and check model validation and remeasurement rules.",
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
    "BCarbon v3.0 uses repeat measurements. The 2026 submission deadline was 1 December. Confirm the next window with BCarbon.",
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
    "https://label-bas-carbone.ecologie.gouv.fr/la-methode-grandes-cultures"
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
    "Commission Delegated Regulation (EU) 2026/2617 was adopted on 9 July 2026, published on 27 November 2026 and in force from 17 December 2026. It covers agriculture and agroforestry on mineral soils, and also peatland restoration and afforestation. A project can be certified only through a scheme the Commission has recognised. None had been recognised on 18 December 2026.",
    "https://climate.ec.europa.eu/news-other-reads/news/commission-adopts-certification-methodologies-carbon-farming-under-crcf-regulation-2026-07-10_en"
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
    "T-VER-P-TOOL-01-12 · Agricultural soil carbon",
    "Thailand",
    "Soil gains",
    "Tool",
    "Stock changes",
    "TGO lists this as the tool for the change in soil organic carbon stocks in agricultural project activities, version 1, in force from 1 March 2023. The older deep link cited as T-VER-P-TOOL-01-06 returned a 404 on 18 December 2026. Download the current file from TGO and use it only where a parent methodology names it.",
    "https://ghgreduction.tgo.or.th/en/"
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
    "Rewetting and restoration of peatlands and other organic soils sit in the same Delegated Regulation (EU) 2026/2617, in force from 17 December 2026. Check the unit type. A recognised certification scheme is still required, and rewetting is not a mineral-soil carbon gain.",
    "https://climate.ec.europa.eu/news-other-reads/news/commission-adopts-certification-methodologies-carbon-farming-under-crcf-regulation-2026-07-10_en"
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
    "Commission Delegated Regulation (EU) 2026/285, adopted on 3 February 2026, certifies biochar as a permanent carbon removal, together with direct air capture and biogenic capture with storage. Check permitted uses. Issuance still depends on a recognised certification scheme.",
    "https://climate.ec.europa.eu/areas-action/carbon-removals-and-carbon-farming/certification-methodologies_en"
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
];
const analysisRows=[
  [
    "Laboratory analyst tests prepared fine soil for organic and total carbon by combustion.",
    "One result per submitted portion. ISO 10694 defines a test, with no field resampling schedule.",
    "Ask how the lab handles carbonate, moisture correction, blanks and duplicate tests.",
    "Count depth layers, replicates and retests. A lab percentage alone says nothing about hectare stocks.",
    "The client commissions the test or survey. ISO publishes the technical specification. The receiving programme decides whether it will accept the result.",
    "Ask for the lab’s accreditation schedule covering the actual test and matrix. ISO does not approve the project or issue credits.",
    "Obtain a lab or survey quotation. Standards access may cost extra.",
    []
  ],
  [
    "Survey lead designs a field inventory for mineral soils and maps sampling strata.",
    "Baseline and repeat stock surveys. The project determines when a change must be detectable.",
    "Pair organic carbon with dry bulk density, coarse fragments and measured depth.",
    "Compare the same soil mass where density changes. Include repeat field visits and spatial uncertainty.",
    "The client commissions the test or survey. ISO publishes the technical specification. The receiving programme decides whether it will accept the result.",
    "Ask for the lab’s accreditation schedule covering the actual test and matrix. ISO does not approve the project or issue credits.",
    "Obtain a lab or survey quotation. Standards access may cost extra.",
    []
  ],
  [
    "Field team follows the FAO sampling and monitoring plan.",
    "Design baseline and repeat surveys around the change of interest.",
    "Keep sample IDs, location, preparation records and quality controls together.",
    "Map variation before optimising the number of cores. Document how strata are weighted.",
    "The project team uses the tool if the parent methodology permits it. The host programme sets eligibility and appointing rules.",
    "A tool cannot approve the person using it. Obtain the parent method, competent verifier and final registry decision.",
    "Budget for input data and technical review within the parent project. No separate crediting fee established.",
    []
  ],
  [
    "Independent technician records intact cores, handling and transport under the Australian scheme.",
    "Apply at every sampling event. The pocket guide supplements the 2021 method.",
    "Preserve layer identity, including the 0–30 cm split where applicable.",
    "Add time for logging core recovery, stones, labels and chain of custody.",
    "The proponent engages an independent sampling technician. The project must use a registered Category 2 greenhouse and energy auditor for audits.",
    "The Clean Energy Regulator registers auditors and assesses reports. Confirm the technician’s independence separately from the auditor’s registration.",
    "Obtain separate quotes for field travel, cores by depth, lab work or sensor calibration, modelling and scheduled audits.",
    [
      "https://cer.gov.au/schemes/australian-carbon-credit-unit-scheme/accu-scheme-methods/estimating-soil-organic-carbon-sequestration-using-measurement-and-models-method",
      "https://cer.gov.au/schemes/australian-carbon-credit-unit-scheme/how-to-participate-accu-scheme/project-reporting-and-audits"
    ]
  ],
  [
    "Project agronomist organises field sampling and, for a modelled route, a modelling team.",
    "Verra’s v2.1 FAQ gives five-year SOC measurement intervals. Confirm v2.2 timing, onboarding dates and corrections before budgeting.",
    "V2.2 lists Dumas combustion and eligible infrared methods. Check the approved approach, calibration and quality controls. No single lab is named here.",
    "Map fields and land histories, then budget matched samples, model validation and repeat campaigns. Count each depth layer separately.",
    "The project proponent arranges monitoring and engages an independent validation and verification body (VVB) approved for the relevant VCS scope.",
    "A recognised accreditation body checks the VVB’s competence. Verra approves its scope and reviews submissions. A field technician cannot sign off a credit by taking a core.",
    "Verra’s published schedule lists US$3,750 registration review and US$5,000 verification review per request, including a US$2,500 prepayment component in the latter. Confirm current exemptions and rates. VVB and field quotes are separate.",
    [
      "https://verra.org/validation-verification/",
      "https://verra.org/verra-releases-updated-fee-schedule/",
      "https://verra.org/methodologies-main/frequently-asked-questions-vm0042/"
    ]
  ],
  [
    "Project team chooses an eligible practice module and documents management units.",
    "The module and chosen quantification route govern field repeats. A five-year certification cycle alone cannot specify core counts.",
    "Check whether the route uses measured stocks, model inputs or approved factors. Obtain the matching lab specifications.",
    "Split fields by management, justify controls and budget validation once across compatible modules.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3"
    ]
  ],
  [
    "Farm team records practices. Sampling contractors and model specialists prepare the evidence.",
    "SEP v1.1 verification checklist calls for soil sampling at least every five years. Check applicable errata and exceptions.",
    "Retain sample locations, lab methods and model calibration data. Confirm analytical eligibility under the current protocol package.",
    "Costs depend on field groupings, input histories and whether the model needs extra local validation.",
    "The developer engages an approved verification body for the protocol. The Reserve checks potential conflicts before verification proceeds.",
    "Accreditation and Reserve approval apply to the verifier. The Reserve reviews the verification package before issuance.",
    "Reserve guidance lists US$0.20 per CRT issued. That is an issuance charge. Get separate quotes for verification, fieldwork and account costs.",
    [
      "https://climateactionreserve.org/how/verification/",
      "https://climateactionreserve.org/how/reserve-carbon-credit-program/register/",
      "https://climateactionreserve.org/wp-content/uploads/2025/10/Soil-Enrichment-Protocol-V-1.1-Package-CCP-Oct-30-2025.pdf#page=125"
    ]
  ],
  [
    "Project team stratifies the site and documents carbon mass changes under BCarbon v3.0.",
    "Baseline, then resample in the same month or season at least once every five years. Minimum project duration of five years.",
    "Keep the same laboratory throughout unless an exception is justified under §8.3.4. Document sample preparation, quality control and bulk density.",
    "Allow for baseline variability, repeat cores, interim calculations and final reconciliation.",
    "The developer pays an approved independent validation and verification body. BCarbon requires at least one verification site visit under §3.3.",
    "BCarbon reviews the application with the external body and decides whether to approve it. The protocol references ISO 14064-3 assurance. Confirm accreditation separately.",
    "Quote by soil stratum and depth. Obtain a separate project review fee from BCarbon.",
    [
      "https://framerusercontent.com/assets/cUCjIuJsDvzPLm4J0CXcvJVP4Ds.pdf",
      "https://framerusercontent.com/assets/cUCjIuJsDvzPLm4J0CXcvJVP4Ds.pdf"
    ]
  ],
  [
    "Sampling team and imagery analyst link ground observations to multispectral data.",
    "Plan imagery coverage and repeat ground checks separately. The registry summary gives no fixed interval.",
    "Lab carbon measurements train the model. Ask which samples were held back for independent testing.",
    "Budget soil cores, geolocation, imagery quality checks, model fitting and new ground data where crops or soil types change.",
    "The proponent selects a validation and verification coordinator team under the applicable Regen credit protocol. Check the credit class alongside the method.",
    "The protocol sets verifier requirements. Regen Registry handles the registry process. Ask for the named reviewers and their conflict declarations. External accreditation was not confirmed for this entry.",
    "Request separate prices for the monitoring provider, verification team and registry processing.",
    [
      "https://handbook.regen.network/regen-validation-and-verification/regen-registry-verification-and-validation-manual/verification-process"
    ]
  ],
  [
    "Independent technician samples mapped carbon estimation areas under the 2021 method.",
    "Baseline, then rounds every 1–5 years. Reporting and audit deadlines are separate.",
    "Specified laboratory techniques or calibrated field sensors. Confirm the accepted procedure and quality controls before collection.",
    "The hybrid option may reduce sampling. Include calibration, raw data checks and failed-core replacements.",
    "The proponent engages an independent sampling technician. The project must use a registered Category 2 greenhouse and energy auditor for audits.",
    "The Clean Energy Regulator registers auditors and assesses reports. Confirm the technician’s independence separately from the auditor’s registration.",
    "Obtain separate quotes for field travel, cores by depth, lab work or sensor calibration, modelling and scheduled audits.",
    [
      "https://cer.gov.au/schemes/australian-carbon-credit-unit-scheme/accu-scheme-methods/estimating-soil-organic-carbon-sequestration-using-measurement-and-models-method",
      "https://cer.gov.au/schemes/australian-carbon-credit-unit-scheme/how-to-participate-accu-scheme/project-reporting-and-audits"
    ]
  ],
  [
    "Rangeland surveyors combine stocking records, fire history and grassland observations.",
    "Log grazing changes and fire events as they occur. Confirm each monitoring period in the project plan.",
    "Separate the soil stock route from methane accounting. Confirm the soil assay if measuring stock change.",
    "Reconstruct past fire frequency, animal density and movement. Do not assign methane reductions to soil gains.",
    "The project proponent arranges monitoring and engages an independent validation and verification body (VVB) approved for the relevant VCS scope.",
    "A recognised accreditation body checks the VVB’s competence. Verra approves its scope and reviews submissions. A field technician cannot sign off a credit by taking a core.",
    "Verra’s published schedule lists US$3,750 registration review and US$5,000 verification review per request, including a US$2,500 prepayment component in the latter. Confirm current exemptions and rates. VVB and field quotes are separate.",
    [
      "https://verra.org/validation-verification/",
      "https://verra.org/verra-releases-updated-fee-schedule/"
    ]
  ],
  [
    "Grazing managers supply activity records and a monitoring team documents co-benefits.",
    "Check the CarbonPlus credit class and approved monitoring plan for repeat surveys.",
    "Keep soil measurements distinct from biodiversity and grazing indicators. Confirm the lab scope for the chosen method.",
    "Budget paddock mapping, management history and co-benefit surveys alongside any carbon tests.",
    "The proponent selects a validation and verification coordinator team under the applicable Regen credit protocol. Check the credit class alongside the method.",
    "The protocol sets verifier requirements. Regen Registry handles the registry process. Ask for the named reviewers and their conflict declarations. External accreditation was not confirmed for this entry.",
    "Request separate prices for the monitoring provider, verification team and registry processing.",
    [
      "https://handbook.regen.network/regen-validation-and-verification/regen-registry-verification-and-validation-manual/verification-process"
    ]
  ],
  [
    "Farm advisers compile crop rotations, inputs, yields and soil characteristics.",
    "Five-year renewable project term. Keep annual farm records. This term does not mandate annual cores.",
    "Identify the approved calculation tool and which soil parameters require tests.",
    "Reconcile parcel boundaries, crop histories and input invoices. Group audits may share document review.",
    "The project owner or representative assembles the evidence and arranges independent verification. Check the method’s auditor eligibility criteria before appointment.",
    "The French authorities administer Label bas-carbone. Request the independent audit and the authority’s decision recognising reductions.",
    "Obtain an adviser and audit quote. Ask whether the cooperative pools costs across farms.",
    [
      "https://label-bas-carbone.ecologie.gouv.fr/sites/default/files/2023-02/LBC_FAQ_Grandes_Cultures_V2.pdf#page=20",
      "https://label-bas-carbone.ecologie.gouv.fr/la-methode-grandes-cultures"
    ]
  ],
  [
    "Hedgerow adviser maps hedge length, condition and management with the farmer.",
    "Five-year commitment renewable twice under the cited guidance. Check survey dates in the management plan.",
    "Separate estimated woody biomass from soil carbon. Check if the applicable calculation requires cores.",
    "Measure hedge length by type, record pruning and revisit comparable segments. Price per kilometre and visit.",
    "The project owner or representative assembles the evidence and arranges independent verification. Check the method’s auditor eligibility criteria before appointment.",
    "The French authorities administer Label bas-carbone. Request the independent audit and the authority’s decision recognising reductions.",
    "Obtain an adviser and audit quote. Ask whether the cooperative pools costs across farms.",
    [
      "https://label-bas-carbone.ecologie.gouv.fr/sites/default/files/2023-02/LBC_FAQ_Grandes_Cultures_V2.pdf#page=20",
      "https://label-bas-carbone.ecologie.gouv.fr/sites/default/files/2022-11/Webinaire%20m%C3%A9thode%20Haies.pdf#page=5"
    ]
  ],
  [
    "Grassland manager documents continuous land use, with a specialist preparing the soil estimate.",
    "Confirm the commitment term and sampling dates against the approved permanent grassland plan.",
    "Ask which baseline soil data the method accepts and how conversion or ploughing is detected.",
    "Collect parcel history and continuity evidence. Check grassland conversion risk before paying for lab work.",
    "The project owner submits a plan to Stichting Nationale Koolstofmarkt (SNK). Confirm the named validator, independent verifier and contracting party in the project agreement.",
    "SNK administers validation and the register. Ask for the validation decision and verification report. External accreditation was not confirmed.",
    "SNK publishes a validation process and tariff references. Quote validation, verification and registry charges separately.",
    [
      "https://nationaleco2markt.nl/wp-content/uploads/2024/02/Stappenuitleg-SNK-hoofdpunten-uit-het-Rulebook-090224.pdf#page=2"
    ]
  ],
  [
    "Arable farmer and adviser document rotation, residues and changes in inputs.",
    "Keep crop-year records throughout the project. Confirm verification and sampling dates in the plan.",
    "Check approved stock estimation inputs and any required baseline soil tests.",
    "Reconcile crop and residue records for every participating parcel. Price modelling separately from testing.",
    "The project owner submits a plan to Stichting Nationale Koolstofmarkt (SNK). Confirm the named validator, independent verifier and contracting party in the project agreement.",
    "SNK administers validation and the register. Ask for the validation decision and verification report. External accreditation was not confirmed.",
    "SNK publishes a validation process and tariff references. Quote validation, verification and registry charges separately.",
    [
      "https://nationaleco2markt.nl/wp-content/uploads/2024/02/Stappenuitleg-SNK-hoofdpunten-uit-het-Rulebook-090224.pdf#page=2"
    ]
  ],
  [
    "Operator or group commissions stratified fieldwork and model validation where required.",
    "For model verification the default is within 18 months either side of the start, then at least every five years. Qualifying monitoring networks may substitute.",
    "Repeat the same locations and analytical approach. Sample size follows uncertainty rules. A specific process-model option allows 20% of the equation (8) count.",
    "Compare existing network coverage with field sampling costs. The 20% option is conditional and cannot be applied to arbitrary sample plans.",
    "The operator or group applies through a recognised certification scheme. An independent certification body carries out audits. Ask the scheme how it allocates and invoices auditors.",
    "Under EU 2024/3012 national accreditation or competent authority recognition applies to certification bodies. The Commission recognises schemes. Check the specific recognition decision.",
    "Request a scheme and audit quote. Group certification can share overheads but individual monitoring duties still apply.",
    [
      "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024R3012#page=21",
      "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202602617#page=21"
    ]
  ],
  [
    "Smallholder project team runs SHAMBA with RothC soil modelling.",
    "Update input histories when land management changes. Check the parent project monitoring period.",
    "Check climate, soil and land-use inputs against local evidence. The model supplies no lab authorisation.",
    "Cost the collection of consistent histories across many small farms and modelling expertise.",
    "The project team uses the tool if the parent methodology permits it. The host programme sets eligibility and appointing rules.",
    "A tool cannot approve the person using it. Obtain the parent method, competent verifier and final registry decision.",
    "Budget for input data and technical review within the parent project. No separate crediting fee established.",
    []
  ],
  [
    "Project analyst applies TGO’s agricultural soil organic carbon tool, listed as T-VER-P-TOOL-01-12, to eligible land categories.",
    "Use the accounting periods of the applicable Premium T-VER methodology. Version 1 of the tool has been in force since 1 March 2023. Confirm you have the current file, because the old 01-06 download no longer resolves.",
    "Check land classification, factors and initial data sources before commissioning samples.",
    "Map transitions between land uses and management categories. Budget local data review.",
    "The project team uses the tool if the parent methodology permits it. The host programme sets eligibility and appointing rules.",
    "A tool cannot approve the person using it. Obtain the parent method, competent verifier and final registry decision.",
    "Budget for input data and technical review within the parent project. No separate crediting fee established.",
    []
  ],
  [
    "AEI proposes monitoring across agricultural and conservation lands.",
    "Public comment stage in the linked record. No final timetable assumed.",
    "Confirm approved analytical methods after publication.",
    "Pilot the sampling burden separately for cropland and extensive rangeland.",
    "The developer proposes the monitoring arrangements. Check for a final approved credit class before hiring anyone to generate credits.",
    "Submission or public comment establishes no authority to issue. Confirm final verifier requirements with Regen.",
    "Pilot costs only. Obtain written confirmation of eligibility before paying for certification.",
    [
      "https://handbook.regen.network/regen-validation-and-verification/regen-registry-verification-and-validation-manual/verification-process"
    ]
  ],
  [
    "Ruuts proposes grazing and soil monitoring including ecological co-benefits.",
    "Initial submission in the linked record. No binding cadence assumed.",
    "Request the final field and laboratory protocol before using results for crediting.",
    "Allow for infiltration and biodiversity checks alongside grazing records.",
    "The developer proposes the monitoring arrangements. Check for a final approved credit class before hiring anyone to generate credits.",
    "Submission or public comment establishes no authority to issue. Confirm final verifier requirements with Regen.",
    "Pilot costs only. Obtain written confirmation of eligibility before paying for certification.",
    [
      "https://handbook.regen.network/regen-validation-and-verification/regen-registry-verification-and-validation-manual/verification-process"
    ]
  ],
  [
    "Farmer and adviser supply crop, input and management records for a supply chain programme.",
    "Check the enrolment contract for reporting seasons, inspections and any repeat testing.",
    "Obtain the current assurance statement, sample rules and treatment of estimated emissions.",
    "Budget record entry, invoice checks and data permissions. Check which supply chain partner may claim the result.",
    "The farmer joins the programme. Ask Soil Capital who appoints and pays the assurance provider for your season.",
    "Check the signed assurance scope and beneficiary. A supply chain certificate is distinct from a retired offset.",
    "Request the current enrolment fee, adviser cost, deductions and net payment.",
    []
  ],
  [
    "The mill supplies material records and the farmer documents application to each management unit.",
    "Section 7.1.3 requires measurements or model parameter checks at least every five years, depending on approach.",
    "Check soil carbon and amendment composition separately. Keep evidence of sludge origin and treatment.",
    "Track batches, transport, application rates and the alternative fate of the material. Budget any contaminant tests separately.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3",
      "https://globalgoals.goldstandard.org/standards/402.2_v1.0_LUF_AGR_AM_SOC-Module-Pulp-and-paper.pdf#page=12"
    ]
  ],
  [
    "Agronomist records the product formulation and treatment history by field.",
    "Log each application. Confirm repeat soil measurements against module 402.3 and the selected approach.",
    "Ask which soil tests and untreated comparisons the monitoring plan requires.",
    "Retain batch identity, dosage and timing. Account for other management changes that could explain a difference.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3"
    ]
  ],
  [
    "Grower and adviser establish past tillage and document operations on each plot.",
    "Record passes each season and check the module’s monitoring plan for physical resampling.",
    "Ask how depth and density are handled. Near-surface gains may reflect redistribution across layers.",
    "Collect machinery logs and evidence of exceptions. Price extra depth layers separately where needed.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3"
    ]
  ],
  [
    "Pasture manager records grazing intensity and pasture changes by management unit.",
    "Keep a grazing calendar. Confirm repeat stock surveys in the approved plan.",
    "Check treatment of compaction, dry soil mass and field variability across paddocks.",
    "Allocate time for herd movements, stocking days, forage and repeat surveys away from biased locations.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3"
    ]
  ],
  [
    "Farmer maps cover crop establishment, species and termination by parcel.",
    "Record sowing and termination each cycle. Verify stock measurement timing against module 402.6.",
    "Check whether field samples or calibrated models support the soil claim. Imagery can corroborate cover.",
    "Collect seed records and cover duration. Distinguish new practice from crops already grown in the baseline.",
    "The developer selects a Gold Standard approved VVB with matching sector scope. The project team organises field or model evidence under the framework and applicable module.",
    "Gold Standard lists eligible bodies and controls certification review. Check the named body, its accreditation and conflicts before engaging it.",
    "Schedule v3.1 lists US$1,000 preliminary review and US$2,500 design review at standard rates. Discounts may apply. Pay these at project level, once per applicable request, never once per module. Auditor and tests cost extra.",
    [
      "https://globalgoals.goldstandard.org/verification-validation-bodies/",
      "https://globalgoals.goldstandard.org/standards/Gold-Standard-Fee-Schedule-v.3.1.pdf#page=3"
    ]
  ],
  [
    "Landowner and project team prove a credible threat of conversion and continued grass cover.",
    "US v2.1 calls for verification at least every six years, with interim reporting where applicable.",
    "Check land eligibility and the protocol’s stock estimates before commissioning any cores.",
    "Budget legal documents, conversion risk evidence and land-cover monitoring. A laboratory cannot establish the counterfactual.",
    "The developer engages an approved verification body for the protocol. The Reserve checks potential conflicts before verification proceeds.",
    "Accreditation and Reserve approval apply to the verifier. The Reserve reviews the verification package before issuance.",
    "Reserve guidance lists US$0.20 per CRT issued. That is an issuance charge. Get separate quotes for verification, fieldwork and account costs.",
    [
      "https://climateactionreserve.org/how/verification/",
      "https://climateactionreserve.org/how/reserve-carbon-credit-program/register/",
      "https://www.climateactionreserve.org/wp-content/uploads/2023/10/U.S.-Grassland-Protocol-Version-2.1-Package-July-18-2023.pdf#page=85"
    ]
  ],
  [
    "Canadian project team documents eligible parcels and avoided conversion to cropland.",
    "The cited Canadian protocol requires verification at least every six years. Check the revision and interim reports.",
    "Confirm the Canadian factors and soil zones. US project parameters cannot be assumed.",
    "Allow for mapping, title review, protection agreements and repeated evidence of retained grassland.",
    "The developer engages an approved verification body for the protocol. The Reserve checks potential conflicts before verification proceeds.",
    "Accreditation and Reserve approval apply to the verifier. The Reserve reviews the verification package before issuance.",
    "Reserve guidance lists US$0.20 per CRT issued. That is an issuance charge. Get separate quotes for verification, fieldwork and account costs.",
    [
      "https://climateactionreserve.org/how/verification/",
      "https://climateactionreserve.org/how/reserve-carbon-credit-program/register/",
      "https://climateactionreserve.org/wp-content/uploads/2022/02/Canada_Grassland_Project_Protocol_V1.0_COMBINED_2.2022.pdf#page=91"
    ]
  ],
  [
    "A peatland surveyor maps peat condition and restoration work. A separate approved body verifies outcomes.",
    "First verification five years after restoration ends, then at least every ten years.",
    "Use condition surveys and applicable emissions factors. A standard agricultural carbon test cannot establish peat emissions.",
    "Quote access, peat depth and condition surveys, repeat photographs, restoration checks and verification visits.",
    "The project developer contracts a Peatland Code approved validation and verification body.",
    "Check the Code’s current list, the body’s scope and its signed findings. The registry records unit status.",
    "Registry guidance lists £0.15 per pending unit at validation and a £100 minimum for issuing or converting units at verification. Survey and auditor fees are extra.",
    [
      "https://www.iucn-uk-peatlandprogramme.org/using-peatland-code/verification",
      "https://www.iucn-uk-peatlandprogramme.org/registry-fees"
    ]
  ],
  [
    "A hydrologist and vegetation survey team document drainage and rewetting.",
    "Plan seasonal water and vegetation observations. Confirm frequency in the approved monitoring plan.",
    "Match vegetation and water conditions to the method’s emissions estimates. Include methane where applicable.",
    "Price monitoring wells, field access and maintenance. A single soil sample cannot demonstrate rewetting.",
    "The project proponent arranges monitoring and engages an independent validation and verification body (VVB) approved for the relevant VCS scope.",
    "A recognised accreditation body checks the VVB’s competence. Verra approves its scope and reviews submissions. A field technician cannot sign off a credit by taking a core.",
    "Verra’s published schedule lists US$3,750 registration review and US$5,000 verification review per request, including a US$2,500 prepayment component in the latter. Confirm current exemptions and rates. VVB and field quotes are separate.",
    [
      "https://verra.org/validation-verification/",
      "https://verra.org/verra-releases-updated-fee-schedule/"
    ]
  ],
  [
    "Coastal specialists map habitat, tidal boundaries and sediment changes.",
    "Schedule field visits around access and tidal conditions. Follow the selected stock and monitoring procedures.",
    "If sediment is sampled, confirm core depth, density and carbon analysis. Keep biomass evidence separate.",
    "Budget boat access, habitat mapping, sediment work and treatment of other greenhouse gases.",
    "The project proponent arranges monitoring and engages an independent validation and verification body (VVB) approved for the relevant VCS scope.",
    "A recognised accreditation body checks the VVB’s competence. Verra approves its scope and reviews submissions. A field technician cannot sign off a credit by taking a core.",
    "Verra’s published schedule lists US$3,750 registration review and US$5,000 verification review per request, including a US$2,500 prepayment component in the latter. Confirm current exemptions and rates. VVB and field quotes are separate.",
    [
      "https://verra.org/validation-verification/",
      "https://verra.org/verra-releases-updated-fee-schedule/"
    ]
  ],
  [
    "Hydrology specialists and the operator track water management and organic soil condition.",
    "EU recertification at least every five years unless the methodology is stricter. Field readings can be more frequent.",
    "Check the peatland-specific water and emissions monitoring route. Mineral soil sampling rules do not automatically apply.",
    "Include instruments, site visits, water management evidence and reversal monitoring.",
    "The operator or group applies through a recognised certification scheme. An independent certification body carries out audits. Ask the scheme how it allocates and invoices auditors.",
    "Under EU 2024/3012 national accreditation or competent authority recognition applies to certification bodies. The Commission recognises schemes. Check the specific recognition decision.",
    "Request a scheme and audit quote. Group certification can share overheads but individual monitoring duties still apply.",
    [
      "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024R3012#page=21",
      "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202602617#page=10"
    ]
  ],
  [
    "Regional peat specialists assess baseline drainage, vegetation and post-restoration conditions.",
    "Check the regional project’s water monitoring and review calendar.",
    "Review how condition classes translate to emissions and how uncertainty is handled.",
    "Allow for local hydrological work, site access and documentation of the alternative drainage scenario.",
    "The regional project organisation arranges wetland monitoring. Request the project’s named technical reviewer and funding agreement.",
    "Check the regional authority’s documentation, review statement and register. No common international accreditation was established.",
    "Quote hydrology, vegetation surveys and review separately from earthworks and water control structures.",
    []
  ],
  [
    "Biochar producer and end user document eligible feedstock, conversion and final use.",
    "Record production and delivery batches. Confirm analytical frequency for each process under v1.2.",
    "Test qualifying biochar properties and carbon stability using the method’s accepted procedures.",
    "Price feedstock screening, process data, assays and tracking to final use. Soil cores alone cannot verify manufactured carbon.",
    "The project proponent arranges monitoring and engages an independent validation and verification body (VVB) approved for the relevant VCS scope.",
    "A recognised accreditation body checks the VVB’s competence. Verra approves its scope and reviews submissions. A field technician cannot sign off a credit by taking a core.",
    "Verra’s published schedule lists US$3,750 registration review and US$5,000 verification review per request, including a US$2,500 prepayment component in the latter. Confirm current exemptions and rates. VVB and field quotes are separate.",
    [
      "https://verra.org/validation-verification/",
      "https://verra.org/verra-releases-updated-fee-schedule/"
    ]
  ],
  [
    "Plant operator assembles production records, carbon assays and proof of use.",
    "Distinguish facility approval from output audits. Confirm reporting windows and batch rules with Puro.",
    "Obtain the applicable carbon and stability test panel and approved sampling frequency.",
    "Allocate facility audit cost over eligible output. Check the effect of small production volumes on cost per tonne.",
    "The supplier prepares plant and output data for third-party audit under the Puro system. Check who assigns the auditor in the facility agreement.",
    "The issuing body reviews audit completion. Confirm the auditor’s approval and independence under the applicable Puro rules.",
    "For audits below the cited Tier 1 threshold, the supplier schedule specifies €12,000 flat. Above it, a per-CORC structure applies. Confirm applicability before quoting.",
    [
      "https://puro.earth/certified-carbon-credits/fees/"
    ]
  ],
  [
    "Producer and supply chain partners track each eligible sink to the specified destination.",
    "Track batches continuously. CSI reports annual interlaboratory comparison for endorsed labs. That is separate from batch testing.",
    "Use the applicable CSI list of endorsed laboratories. Confirm the required analytical package and subcontractors.",
    "Include chain of custody, assay panels, delivery reconciliation and end-use evidence.",
    "The operator works with a certification body under the Carbon Standards International (CSI) system. Check endorsement of the exact production setup and service providers.",
    "CSI sets endorsement and certification rules. Verify the named inspector and certification body separately from the laboratory.",
    "Request pricing for inspection, sample analysis, tracking software and registration. Confirm who pays when batches fail.",
    [
      "https://www.carbon-standards.com/en/standards/global-biochar-c-sink/",
      "https://www.carbon-standards.com/en/news/what-are-endorsement-validation-issuance-and-re-endorsement/"
    ]
  ],
  [
    "An artisan project manager coordinates trained producers and site documentation.",
    "Keep kiln-event and application records. Confirm inspection and testing frequency for the approved setup.",
    "Verify technology, feedstock, training and sampling rules under the artisan route.",
    "Many small kilns can make training, travel, identity checks and field evidence the largest work items.",
    "The operator works with a certification body under the Carbon Standards International (CSI) system. Check endorsement of the exact production setup and service providers.",
    "CSI sets endorsement and certification rules. Verify the named inspector and certification body separately from the laboratory.",
    "Request pricing for inspection, sample analysis, tracking software and registration. Confirm who pays when batches fail.",
    [
      "https://www.carbon-standards.com/en/standards/global-biochar-c-sink/",
      "https://www.carbon-standards.com/en/news/what-are-endorsement-validation-issuance-and-re-endorsement/"
    ]
  ],
  [
    "US or Canadian operator tracks feedstock, conversion, transport and destination.",
    "Check version 1.0 and any applicable update for reporting and batch sampling dates.",
    "Confirm the approved analytical tests for eligible material and storage route.",
    "Budget plant data collection, sampling, lifecycle emissions and inspection of downstream records.",
    "The developer engages an approved verification body for the protocol. The Reserve checks potential conflicts before verification proceeds.",
    "Accreditation and Reserve approval apply to the verifier. The Reserve reviews the verification package before issuance.",
    "Reserve guidance lists US$0.20 per CRT issued. That is an issuance charge. Get separate quotes for verification, fieldwork and account costs.",
    [
      "https://climateactionreserve.org/how/verification/",
      "https://climateactionreserve.org/how/reserve-carbon-credit-program/register/"
    ]
  ],
  [
    "Producer and storage partner submit production and delivery evidence for independent review.",
    "Follow the production protocol and chosen storage module for monitoring and issuance windows.",
    "Confirm approved carbon measurements, quality controls and storage evidence for the selected route.",
    "Include metering, sampling, emissions accounting and reconciliation of every eligible delivery.",
    "Isometric requires independent validation by a qualified VVB. Ask for the assigned body and its conflict assessment.",
    "Isometric assesses verifier eligibility, with case-specific routes under its standard. Check the current protocol scope.",
    "Isometric charges buyers a pathway-specific fee per delivered tonne. Production tests, operator time and measurement costs remain separate.",
    [
      "https://isometric.com/pricing",
      "https://registry.isometric.com/standard/2.2"
    ]
  ],
  [
    "A producer or operator group documents feedstock, processing and durable storage through its scheme.",
    "Check the permanent removal rules for tighter audit and batch requirements than the EU framework minimum.",
    "Verify the biochar properties, carbon content and eligible end use under the permanent removal method.",
    "Budget production metering, analysis and proof of storage. Agricultural mineral soil sampling has a different purpose.",
    "The operator or group applies through a recognised certification scheme. An independent certification body carries out audits. Ask the scheme how it allocates and invoices auditors.",
    "Under EU 2024/3012 national accreditation or competent authority recognition applies to certification bodies. The Commission recognises schemes. Check the specific recognition decision.",
    "Request a scheme and audit quote. Group certification can share overheads but individual monitoring duties still apply.",
    [
      "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32024R3012#page=21"
    ]
  ],
  [
    "Recover the original land management plan, farm records and historical soil assumptions.",
    "Inactive since March 2023. Use the vintage-specific plan for any surviving obligations.",
    "Check which measurements or default factors underpinned old estimates.",
    "Reconcile parcel history and old assumptions before comparing with VM0042.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ],
  [
    "Recover the grassland monitoring team’s records of pasture condition and management.",
    "Inactive after consolidation. Confirm any transition rules for an existing project.",
    "Reconstruct the sampling depths or modelling inputs used at the time.",
    "Compare grazing boundaries and baseline assumptions before mapping to another method.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ],
  [
    "Identify the tropical peat hydrology team from the project documentation.",
    "Inactive. No new survey cycle assumed.",
    "Check the historical water table and peat emissions approach.",
    "Review drainage maps and water data. Temperate peat rules cannot simply replace this method.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ],
  [
    "Check the original ACR land-use evidence, title and avoided conversion assessment.",
    "Inactive. Check existing agreements for continuing monitoring responsibilities.",
    "Look for historical soil factors and conversion evidence.",
    "Budget a records review and legal boundary checks before considering a replacement pathway.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ],
  [
    "Use the Alberta aggregator and producer records from the original vintage.",
    "Crediting ended in December 2021. Historical obligations follow the original agreement.",
    "Check eligibility zones, crop and tillage records used for the estimate.",
    "Reconcile equipment passes and field histories. Fresh sampling cannot reopen the expired period.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ],
  [
    "Identify the original project team and tillage evidence if reviewing a historical document.",
    "Withdrawn module. No new monitoring timetable applies.",
    "Check the actual module cited in the project record.",
    "Distinguish this document from module 402.4 before commissioning any new work.",
    "For an existing project, identify the vintage, contracted sampling team and verifier from its historical record. No new engagement is assumed.",
    "Check the original approval against registry records and the transition notice. A current verifier list cannot prove historical authority.",
    "Use archived invoices for historic costs. No new-project price is implied.",
    []
  ]
];
const labels=["Who measures?", "When and how often?", "Lab and evidence", "What drives the workload?", "Who hires and checks?", "Who checks the verifier?", "What does it cost?"];
directoryRoot.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;color:#173d33;background:#fcfcf8;font:16px/1.5 Arial,sans-serif}main,header,footer{width:min(92%,1190px);margin:auto}header,nav,.bar,.filters,footer,.title{display:flex;align-items:center;gap:14px}header,footer,.bar{justify-content:space-between}header{height:78px;border-bottom:1px solid #ccd6cb}.title{font-weight:bold;font-size:20px;letter-spacing:-.7px;gap:9px}button,select,input{font:inherit;background:white;color:inherit;cursor:pointer;border:1px solid #c7d1c7;padding:11px 16px;border-radius:8px;font-size:15px}button:hover,select:hover{border-color:#31634c;background:#eef4ed}button.primary{background:#174b3b;color:white;display:flex;align-items:center;gap:10px}button.primary:hover{background:#25674d}#about,#reset{border:0;background:none;text-decoration:underline;text-underline-offset:4px}section{display:grid;grid-template-columns:54% 46%;align-items:center;padding:36px 0 38px}h1,h2{font:normal clamp(52px,5.8vw,82px)/.99 Georgia;letter-spacing:-.055em;margin:16px 0 18px}h2{font-size:36px}.kicker,.heads{font:600 12px/1.5 monospace;letter-spacing:1.4px;text-transform:uppercase;color:#48735c}section p{font-size:18px;max-width:510px;color:#496358;margin:0}#art{width:100%;display:block}.bar{border-bottom:1px solid #c9d3ca;gap:4px}.tabs{display:flex;gap:30px;overflow:auto}.tabs button{white-space:nowrap;border:none;border-radius:0;background:none;padding:13px 0;font-weight:600;color:#64726c;border-bottom:3px solid transparent}.tabs .on{border-color:#166343;color:#125637}.tabs button:hover{color:#173d33}small{font-size:14px;color:#5c7066}#count{white-space:nowrap}.filters{padding:20px 0;gap:10px;flex-wrap:wrap}label{flex:1;position:relative;min-width:210px}label svg{position:absolute;top:13px;left:15px}input{width:100%;cursor:text;padding-left:44px}select{appearance:none;padding-right:37px;background:white url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='8'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%23253d33' fill='none'/%3E%3C/svg%3E\") no-repeat right 14px center;max-width:220px}.row{display:grid;grid-template-columns:23% 36% 18% 19% 4%;align-items:center;padding:21px 18px;gap:0}.row>*{padding-right:12px}.heads{background:#e9efe7;border-radius:6px;padding-block:12px;color:#415d50}details{border-bottom:1px solid #d8ded5}summary{cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}summary:hover,details[open]{background:#f3f6ee}.pill{font-size:14px;background:#e1f0e3;border-radius:20px;padding:5px 11px;justify-self:start}.other{background:#eeeae0;color:#715331}.old{background:#eaeaea;color:#555}.plus{text-align:right;font-size:23px;font-weight:normal;padding:0}details[open] .plus{font-size:0}details[open] .plus:after{content:'−';font-size:23px}.info{padding:0 6% 23px calc(23% + 10px);max-width:1020px}.info p{margin:8px 0 12px}a{color:#176041;text-underline-offset:4px}footer{padding:30px 0 52px}dialog{border:none;border-radius:14px;color:inherit;max-width:min(92%,620px);padding:30px}dialog::backdrop{background:#102b2588}#close{float:right}#empty{padding:34px 0;text-align:center}\n@media(max-width:800px){section{grid-template-columns:1fr;padding:28px 0 14px}#art{max-width:430px;margin:10px auto 0}.tabs{gap:22px}.bar{align-items:start;flex-direction:column}.tabs{max-width:100%}#count{padding:6px 0}.heads{display:none}.row{grid-template-columns:1fr auto 26px;padding:16px 3px;gap:5px}.row b,.row span:nth-child(2){grid-column:1/3}.row b{font-size:14px;color:#51735e}.plus{grid-column:3;grid-row:1/4}.row span:nth-child(3){font-size:14px}.pill{font-size:13px}label{flex-basis:100%}select{flex:1;min-width:0;font-size:14px;padding-left:9px}.filters{gap:6px}.info{padding:6px 10px 20px}.title{font-size:16px}header,nav{gap:6px}header button{font-size:14px;padding:9px}header button svg{display:none}header{height:66px}section p{font-size:16px}footer{align-items:start;flex-direction:column}h1{font-size:clamp(43px,10vw,66px)}}\n:host{display:block;font:16px/1.5 Inter,Arial,sans-serif;color:#173d33}header,footer{width:100%}.tabs{gap:18px}button.primary{white-space:nowrap}.row>*{overflow-wrap:anywhere}@media(max-width:950px){.bar{flex-wrap:wrap}.tabs{max-width:100%}}@media(max-width:520px){.filters select{flex:1 1 100%;max-width:none}header strong{font-size:14px}header button{padding:7px}}</style><header><strong>Soil Carbon Index</strong><nav><button id=about>Guide</button><button class=primary id=csv><svg width=18 height=18 viewBox=\"0 0 18 18\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.6\"><path d=\"M9 1v11m-5-5 5 5 5-5M2 12v4h14v-4\"/></svg>Export CSV</button></nav></header><div class=bar><div class=tabs id=tabs></div><small id=count aria-live=polite></small></div>\n<div class=filters><label><svg width=20 height=20 stroke=\"#547064\" stroke-width=1.8 fill=none><circle cx=8 cy=8 r=6/><path d=\"m13 13 5 5\"/></svg><input id=q type=search aria-label=\"Search directory\" placeholder=\"Search by name, code or practice\"></label><select id=place aria-label=Geography></select><select id=state aria-label=Status></select><select id=method aria-label=Approach></select></div>\n<div class=\"row heads\"><span>Programme</span><span>Method or protocol</span><span>Geography</span><span>Status / type</span></div><div id=list></div>\n<div id=empty hidden>No entries match these filters.</div><footer><small>Reviewed 18 December 2026 · Select any entry for its source and scope.</small><button id=reset>Clear all filters</button></footer>\n<dialog id=guide><button id=close>Close</button><h2>Reading the index</h2><p>A programme sets the rules for issuing credits. A methodology defines how to calculate the climate benefit. A module or tool supplies one part of that calculation. Each row represents one document or route, so several rows can belong to the same programme.</p>\n<p><b>Soil gains</b> track increases in soil organic carbon (SOC). <b>Avoided loss</b> estimates what would have been released if land use changed. <b>Wetlands</b> include both avoided peat emissions and carbon accumulation. <b>Biochar</b> tracks carbon in a material added to soil.</p>\n<p><b>Published</b> means a document is available. Only an explicit programme listing earns an Active label. Under revision may still allow submissions. A draft, tool or supply chain certificate alone cannot establish eligibility for offsets.</p>\n<p><b>Before comparing tonnes</b>, check the baseline, sampling depth, repeat interval, model validation, uncertainty deductions and who covers carbon losses. A soil carbon percentage alone cannot establish a stock change per hectare.</p>\n<p>This selection focuses on agricultural soils, with related pathways for context. It excludes most forestry methods and private contracts. International entries still have local conditions. Confirm the applicable version, vintage and registration rules with each programme. CSV exports reflect your filters.</p></dialog>\n"


directoryRoot.querySelector('style').textContent+=`
.info{padding:8px 4% 26px;max-width:none}
.info dl{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:#ceddd0;border:1px solid #ceddd0}
.info dl div{background:#fff;padding:18px}.info dl div:last-child{grid-column:1/-1;background:#f6f9f3}
.info dt{font-weight:700;margin-bottom:6px}.info dd{margin:0;color:#304b41}
.info a{display:inline-block;margin:5px 9px 5px 0}
#list details{scroll-margin-top:90px}#list summary{min-height:64px}
@media(max-width:700px){.info dl{grid-template-columns:1fr}.info{padding:8px 0 20px}}
dialog h2{font:800 26px/1.2 Inter,Arial,sans-serif;letter-spacing:-.03em;margin:0 42px 12px 0}
dialog p{font-size:16px;max-width:none;color:#304b41}
`;
function assessment(i){
 const a=analysisRows[i];
 return '<dl>'+labels.map((l,j)=>'<div><dt>'+l+'</dt><dd>'+a[j]+'</dd></div>').join('')+'</dl>'+a[7].map((u,j)=>'<a href="'+u+'" target="_blank" rel="noopener">'+new URL(u).hostname.replace(/^www[.]/,'')+' · '+(j+1)+'</a>').join(' ')+'<a href="#entry-'+(i+1)+'">Link to assessment</a> ';
}

const $=id=>directoryRoot.getElementById(id), fields=['place','state','method'].map($),categories=['All entries','Measurement','Soil gains','Avoided loss','Wetlands','Biochar'];let current=0,shown;
fields.forEach((s,i)=>{s.add(new Option(['All geographies','All statuses','All approaches'][i],''));[...new Set(records.map(r=>r[i+2+(i?1:0)]))].sort().forEach(x=>s.add(new Option(x,x)));s.onchange=render})
$('q').oninput=render
categories.forEach((c,i)=>{let b=document.createElement('button');b.textContent=c;b.onclick=()=>{current=i;render()};$('tabs').append(b)})
function render(){[...$('tabs').children].forEach((b,i)=>{b.className=i==current?'on':'';b.setAttribute('aria-pressed',i==current)})
shown=records.filter(r=>(!current||r[3]==categories[current])&&fields.every((f,i)=>!f.value||f.value==r[[2,4,5][i]])&&$('q').value.trim().toLowerCase().split(/\s+/).every(t=>[...r,...analysisRows[records.indexOf(r)].slice(0,7)].join(' ').toLowerCase().includes(t)))
$('count').textContent=shown.length+' of '+records.length+' entries';$('empty').hidden=shown.length>0;$('csv').disabled=!shown.length;
$('list').innerHTML=shown.map(([p,n,g,c,s,m,d,u])=>`<details id="entry-${records.findIndex(x=>x[1]===n)+1}"><summary class=row><b>${p}</b><span>${n}</span><span>${g}</span><span class="pill ${['Active','Published'].includes(s)?'':['Inactive','Expired','Withdrawn'].includes(s)?'old':'other'}">${s}</span><span class=plus aria-hidden=true>+</span></summary><div class=info><b>${c} · ${m}</b><p>${d}</p>${assessment(records.findIndex(x=>x[1]===n))}<a href="${u}" target=_blank rel=noopener>Official source</a>${p==='Gold Standard'?' &nbsp; <a target=_blank rel=noopener href="https://www.goldstandard.org/publications/paris-agreement-alignment-information">Paris alignment</a>':''}</div></details>`).join('')}
$('reset').onclick=()=>{fields.forEach(f=>f.value='');$('q').value='';current=0;render();$('tabs').scrollLeft=0;$('tabs').scrollIntoView()}
$('about').onclick=()=>$('guide').showModal();$('close').onclick=()=>$('guide').close()
$('csv').onclick=()=>{let a=document.createElement('a');a.download='soil-carbon-index.csv';a.href=URL.createObjectURL(new Blob(['\ufeff', [['Programme','Method','Geography','Category','Status or type','Approach','Scope','Source',...labels,'Additional sources'],...shown.map(r=>{const a=analysisRows[records.indexOf(r)];return [...r,...a.slice(0,7),a[7].join(' | ')]})].map(r=>r.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};render()
const panel=document.getElementById('standards');
function showIndex(){
 const id=location.hash.slice(1)
 if(id==='standards') panel.open=true
 if(!/^entry-[0-9]+$/.test(id))return
 panel.open=true
 if(!$(id)){fields.forEach(f=>f.value='');$('q').value='';current=0;render()}
 if($(id)){$(id).open=true;requestAnimationFrame(()=>$(id).scrollIntoView({block:'start'}))}
}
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
