import { Article } from "../../lib/types";

import workflowImg from "./article_images/rk-2026-006_fig01_workflow.svg";
import recipeImg from "./article_images/rk-2026-006_fig02_recipe.svg";

const article: Article = {
  id: "RK-2026-006",
  title: "From Food Records to Nutrient Estimates: Software and AI",
  date: "2026-11-30",
  tags: ["#NutrientAnalysis", "#FoodComposition", "#NutritionSoftware", "#ArtificialIntelligence"],
  type: "report",
  template: "standard",
  readTime: "18 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `Follow a recorded Indian meal through food matching, recipe and portion calculations, and software checks to understand how nutrient estimates are made.`,
  content: `
<article>
  <p>In <a href="${import.meta.env.BASE_URL}articles/RK-2026-005">article 005</a>, a participant was served two rotis, dal, vegetable sabzi and tea with milk and sugar. They ate both rotis, about half the dal, all the sabzi and the tea. An app had logged a full bowl of dal and black tea. Before asking how much protein or iron the lunch supplied, we must correct that food record. A nutrient total calculated from the wrong meal is still a total for the wrong meal.</p>
  <p>This article follows the next step: how a food scientist turns a reviewed record into a <strong>nutrient estimate</strong>, what software can assist with, and how to judge whether the output is usable.</p>

  <h2>Learning objectives</h2>
  <p>After reading, you should be able to distinguish a laboratory result from a software estimate, explain how food records are matched to composition data, work through a portion or recipe calculation, identify useful software and AI tasks, and check the main sources of error before using a nutrient report.</p>

  <h2>1. What does nutrient analysis mean?</h2>
  <p><strong>Laboratory nutrient analysis</strong> measures selected components in a collected food sample using specified analytical methods. For example, a laboratory may test a prepared product for protein or fat. The result concerns the tested sample and method. India's Food Safety and Standards Authority (FSSAI) publishes manuals of methods for analysing different food products.<sup><a href="#ref1">1</a></sup></p>
  <p><strong>Software nutrient analysis</strong> usually estimates nutrients by connecting a reported food and amount to a food-composition entry. The entry contains reference values, often expressed per 100 g of edible food. The software scales those values to the amount eaten and adds entries across the meal or day. It has not measured the participant's actual dal or tea in a laboratory. Differences in ingredients, recipes and brands can therefore affect the estimate.<sup><a href="#ref2">2</a>, <a href="#ref3">3</a></sup></p>
  <p>The two approaches answer related but different questions. A laboratory can characterize a sampled dish or product; a dietary-analysis program can estimate nutrient intake from many reported foods. A food scientist chooses the approach, or a combination, according to the decision to be made.</p>

  <h2>2. How does a food record become a nutrient estimate?</h2>
  <p>Begin with <strong>the amount actually eaten</strong>. For the lunch, the dal quantity is half the served amount, not the full bowl in the uncorrected app log. The tea includes milk and sugar. Next, find composition entries that describe the foods closely enough for the nutrient of interest. Then check units, calculate the nutrient contribution of each portion and sum the contributions. Keep the food names, quantities and source entries alongside the final total so another person can review the calculation.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a></sup></p>
  <figure class="science-figure" data-id="FIG-1" data-clean-src="${workflowImg}">
    <img src="${workflowImg}" alt="Five steps: reviewed food record, choose a matching food or recipe, check edible amount and units, calculate nutrient amounts, and review the estimate with its sources." />
    <figcaption>Figure 1: The path from a reported meal to a nutrient estimate. Errors in the record or food match travel into the final total. Diagram created for this article from FAO/INFOODS food-matching and recipe guidance.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a></sup></figcaption>
  </figure>
  <p>Suppose a suitable entry for <em>cooked</em> dal lists <strong>8 g protein per 100 g</strong>, and the participant ate <strong>100 g</strong>. The calculation is 100 ÷ 100 × 8 = <strong>8 g protein</strong>. These numbers are invented to explain the calculation; they are not a measured value for a particular dal. If the participant was served 150 g but left 50 g, using 150 g would produce 12 g and overstate the portion's estimate by 4 g.</p>
  <p>Before calculating, check the basis of each value. Is the database entry for raw or cooked food? Does “100 g” mean edible food or food including an inedible part? Is a spoonful recorded as a known weight, or merely assumed to be one? A value per 100 g cannot be multiplied directly by a portion recorded in millilitres without an appropriate conversion. FAO/INFOODS provides guidance for matching foods and converting units and denominators.<sup><a href="#ref2">2</a>, <a href="#ref5">5</a></sup></p>

  <h2>3. Which food-composition sources and standards matter?</h2>
  <p>A software result is only as interpretable as the food and nutrient definitions behind it. A source may give values for a generic food, a branded product or a cooked dish. Different sources serve different purposes; they should not be treated as interchangeable just because each contains numbers.</p>
  <table class="science-table" data-id="rk006-table-01-sources">
    <caption>Table 1: Sources and guidance used at different stages of nutrient analysis.</caption>
    <thead><tr><th scope="col">Source or guidance</th><th scope="col">What it contributes</th><th scope="col">Question to ask</th></tr></thead>
    <tbody>
      <tr><td><strong>Indian Food Composition Tables (IFCT 2017)</strong></td><td>Published Indian food-composition values.<sup><a href="#ref3">3</a></sup></td><td>Does the entry match the Indian food, edible part and preparation in this record?</td></tr>
      <tr><td><strong>USDA FoodData Central</strong></td><td>Searchable data types, including sampled Foundation Foods, survey foods (FNDDS) and manufacturer-supplied branded data.<sup><a href="#ref6">6</a></sup></td><td>Which data type and version supplied this value? Does it describe the food eaten here?</td></tr>
      <tr><td><strong>FAO/INFOODS guidance</strong></td><td>Methods for documenting food matches, converting units and calculating mixed dishes.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a>, <a href="#ref5">5</a></sup></td><td>Was the match defensible, and were cooking changes handled consistently?</td></tr>
      <tr><td><strong>FSSAI methods manuals</strong></td><td>Methods for laboratory analysis of food products.<sup><a href="#ref1">1</a></sup></td><td>Is a tested composition value needed for the actual product or dish?</td></tr>
      <tr><td><strong>ICMR-NIN nutrient requirements (EAR/RDA)</strong></td><td>Reference requirements for interpreting intake in defined population groups.<sup><a href="#ref7">7</a></sup></td><td>Is the comparison appropriate for the person's age, sex and physiological state, and for the period of intake measured?</td></tr>
    </tbody>
  </table>
  <p><strong>Composition values and nutrient requirements are different things.</strong> IFCT and FoodData Central help estimate what a food contributes. ICMR-NIN's Estimated Average Requirement (EAR) and Recommended Dietary Allowance (RDA) concern requirements for specified groups. A single day's estimated intake below an RDA cannot by itself diagnose a deficiency or describe a person's usual intake. The dietary assessment method and variation across days still matter.<sup><a href="#ref7">7</a>, <a href="#ref8">8</a></sup></p>

  <h2>4. How are mixed dishes and recipes analysed?</h2>
  <p>“Vegetable sabzi” is not one fixed composition. The vegetables, oil, salt and cooking method can vary. A suitable existing cooked-dish entry may be enough for a broad estimate. When the recipe is known and a close entry is unavailable, software can calculate the dish from its ingredients. The researcher records each <strong>edible ingredient amount</strong>, finds a composition entry for each, accounts for relevant cooking changes, and divides the resulting nutrients among the cooked portions.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a></sup></p>
  <p>Cooking can change both food weight and nutrient content. Water added to dal may increase the cooked weight without adding protein; evaporation may decrease a sabzi's weight. A <strong>yield factor</strong> describes a weight change during preparation. A <strong>retention factor</strong> represents the proportion of a particular nutrient retained after preparation. Their values depend on the food, nutrient and cooking method. FAO/INFOODS advises using appropriate factors when a recipe is calculated from raw ingredients. If a trustworthy entry already describes the cooked food, applying the same cooking adjustment again would count it twice.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a></sup></p>
  <figure class="science-figure" data-id="FIG-2" data-clean-src="${recipeImg}">
    <img src="${recipeImg}" alt="A mixed dish can use a suitable cooked-dish entry or an ingredient recipe. The recipe route combines matched ingredient values, relevant cooking adjustments and final cooked weight before assigning nutrients to the amount eaten." />
    <figcaption>Figure 2: Two routes for a cooked mixed dish. Choose one suitable route and record its assumptions. The recipe route needs the final cooked yield to estimate nutrients in the portion eaten.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a></sup></figcaption>
  </figure>
  <p>For a simple example, imagine that a batch of cooked dal weighs <strong>300 g</strong> and its calculated protein total, after any relevant adjustments, is <strong>18 g</strong>. A <strong>150 g</strong> eaten portion is half the batch, so its estimated protein is 18 × 150 ÷ 300 = <strong>9 g</strong>. The figures are invented. The point is that the portion uses the <em>final cooked weight</em> as its denominator. A different recipe or amount eaten needs a new estimate.</p>

  <h2>5. What software is available?</h2>
  <p>Food-composition tables supply data; nutrient-analysis software helps search entries, build recipes, enter amounts and produce totals. Some tools are designed for researchers or professionals; others are consumer food diaries. The examples below were checked from their provider pages or the India App Store on 30 November 2026. A provider's feature description shows what a product offers, not how well it estimates nutrients for Indian meals.</p>
  <table class="science-table" data-id="rk006-table-02-software">
    <caption>Table 2: Examples of tools that can calculate or display nutrient estimates.</caption>
    <thead><tr><th scope="col">Tool</th><th scope="col">Stated function and access</th><th scope="col">Check before using it</th></tr></thead>
    <tbody>
      <tr><td><strong>Cronometer</strong></td><td>India App Store food diary that displays nutrient totals; its listing describes food search and recipe-import features, some in a paid tier.<sup><a href="#ref9">9</a></sup></td><td>Inspect the exact entry, portion, food source and Indian-dish coverage.</td></tr>
      <tr><td><strong>myfood24</strong></td><td>Web-based food diary and research service; its provider describes automatic analysis of more than 100 nutrient attributes in submitted diaries.<sup><a href="#ref10">10</a></sup></td><td>Check licence, study setup, food database and export detail.</td></tr>
      <tr><td><strong>Nutritics</strong></td><td>Professional software with food diaries, recipe analysis and ingredient-yield options documented in its manual.<sup><a href="#ref11">11</a></sup></td><td>Review database matches and recipe assumptions for the target foods.</td></tr>
      <tr><td><strong>Food Processor</strong></td><td>Cloud-based professional recipe and nutrition-analysis software described by its provider.<sup><a href="#ref12">12</a></sup></td><td>Check data provenance, access, recipe handling and output auditability.</td></tr>
    </tbody>
  </table>
  <p>IFCT and USDA FoodData Central can be searched for composition values, but they are <strong>data sources</strong>, not complete diaries for a study participant. When choosing software, ask whether it exposes the underlying food entry and database version, lets you correct a recipe, distinguishes missing values from zero, and exports enough detail to reproduce a calculation. Price and features may change; assess the current version for the intended population and task.</p>

  <h2>6. Where can AI help?</h2>
  <p>In article 005, AI helped suggest foods from a photograph or spoken meal report. At the nutrient-analysis stage, a language model might turn “dal with tadka” into ingredient candidates, or rank possible composition entries for a regional food name. Text recognition can read a nutrition panel or ingredient list from a package image. These steps can save search time, especially when reports use varied spelling or local names. The <strong>nutrient arithmetic</strong> that multiplies a verified value by a verified amount is ordinary calculation; it does not require AI.</p>
  <p>Food matching is an active research task. Lemay and colleagues built benchmark datasets with known mappings and tested large language models for linking reported foods to food-composition databases. Their work shows why a proposed match can be compared with known answers and why a system must be able to say <em>no suitable match</em> when needed. It does not establish that one model will correctly map every regional Indian recipe.<sup><a href="#ref13">13</a></sup></p>
  <p>A useful AI output is therefore a <strong>reviewable suggestion</strong>: the reported phrase, candidate food entry, database identifier, reason for the match and any uncertainty. If a nutrient value is absent from the source, “missing” should remain visible. An AI-filled value is a new estimate with its own source and uncertainty; it must not silently become a measured zero or a known composition value.</p>

  <h2>7. What can go wrong, and how should software be tested?</h2>
  <p>Return to the lunch. Logging a full bowl rather than half the dal changes the quantity. Treating milk-and-sugar tea as black tea changes the ingredients. Selecting a raw-dal entry for a cooked-dal portion changes the basis of the calculation. Each error can survive into a polished report with decimal places.</p>
  <table class="science-table" data-id="rk006-table-03-checks">
    <caption>Table 3: Checks to perform before accepting a nutrient estimate.</caption>
    <thead><tr><th scope="col">Check</th><th scope="col">Practical question</th><th scope="col">Possible consequence if missed</th></tr></thead>
    <tbody>
      <tr><td><strong>Intake record</strong></td><td>Were all foods, additions and leftovers recorded?</td><td>Missing or excess nutrients even with perfect arithmetic</td></tr>
      <tr><td><strong>Food match</strong></td><td>Is the entry the correct food, edible part, preparation and brand if relevant?</td><td>A plausible number for a different food</td></tr>
      <tr><td><strong>Units and amounts</strong></td><td>Are grams, millilitres, household measures and per-100-g bases handled correctly?</td><td>A scaling error in every calculated nutrient</td></tr>
      <tr><td><strong>Recipe</strong></td><td>Were oil, sugar, salt, cooked yield and relevant retention included once?</td><td>Wrong composition per portion, especially for mixed dishes</td></tr>
      <tr><td><strong>Missing data</strong></td><td>Does a blank nutrient mean unknown rather than zero?</td><td>A false impression that the nutrient is absent</td></tr>
      <tr><td><strong>Traceability</strong></td><td>Can the entry, source, version and correction be retrieved?</td><td>Results that cannot be checked or repeated</td></tr>
    </tbody>
  </table>
  <p>A 2026 study entered <strong>12 recipes</strong> into three nutrition-analysis platforms and found differences in their outputs, notably for some micronutrients. It compared software estimates with one another; it did <strong>not</strong> measure the recipes in a laboratory to determine which output was true. Agreement between two apps is therefore a useful consistency check, but it is not proof of accuracy.<sup><a href="#ref14">14</a></sup></p>
  <p>To evaluate a tool for a project, prepare a set of representative foods and recipes with independently recorded ingredients, amounts and cooked yields. Include regional dishes, packaged foods and awkward cases such as an item with no close database match. Check each proposed match, repeat selected calculations by hand, and examine results for individual foods as well as whole meals. If the intended decision requires the composition of an actual product, obtain suitable laboratory results for representative samples and compare the estimates on the same basis. Record software and database versions so the test can be repeated.</p>

  <h2>8. Try it yourself: audit a dal estimate</h2>
  <p>Work through this invented case on your own. A participant was served <strong>180 g</strong> of cooked dal and left <strong>60 g</strong>. A suitable cooked-dal entry lists <strong>7 g protein per 100 g</strong>. The software has logged 180 g and reports <strong>12.6 g protein</strong>.</p>
  <ol>
    <li>Calculate the amount eaten and the protein estimate for that amount.</li>
    <li>Explain which input caused the software's 12.6 g result and how far its estimate is from the corrected one.</li>
    <li>Write down four details you would save with the corrected result so another student could reproduce it.</li>
    <li>Now suppose the dish is homemade and the cooked-dal entry does not fit its ingredients. List the recipe information you would request before calculating from ingredients.</li>
  </ol>
  <p><strong>Self-check:</strong> 180 − 60 = <strong>120 g eaten</strong>; 120 ÷ 100 × 7 = <strong>8.4 g protein</strong>. The uncorrected log overstates this illustrative estimate by <strong>4.2 g</strong>. A reproducible record should include the eaten amount, the matched food and its source, the nutrient value and unit, and the calculation or software version. For a recipe, request ingredient identities and edible weights, additions such as oil and salt, cooking method, final cooked yield and the portion consumed.</p>

  <h2>In brief</h2>
  <p>Software nutrient analysis turns a reviewed food record into an <strong>estimate</strong> by matching food and amount to composition values and calculating the contribution of each portion. Mixed dishes need a suitable cooked entry or a documented recipe calculation. AI can help find and review candidate matches, while the arithmetic and scientific checks remain visible. <strong>The most useful nutrient report is one whose foods, portions, sources and assumptions can be checked.</strong></p>

  <h2>References</h2>
  <ol>
    <li id="ref1"><a href="https://fssai.gov.in/food-testing/manuals-methods-analysis" target="_blank" rel="noopener noreferrer">Food Safety and Standards Authority of India. Manuals and methods of analysis for food products.</a></li>
    <li id="ref2"><a href="https://www.fao.org/fileadmin/templates/food_composition/documents/upload/INFOODSGuidelinesforFoodMatching_version_1_2.pdf" target="_blank" rel="noopener noreferrer">FAO/INFOODS. Guidelines for Food Matching, version 1.2 (2012).</a></li>
    <li id="ref3"><a href="https://www.nin.res.in/ebooks/IFCT2017.pdf" target="_blank" rel="noopener noreferrer">ICMR-National Institute of Nutrition. Indian Food Composition Tables (2017).</a></li>
    <li id="ref4"><a href="https://www.fao.org/infoods/infoods/recipes/en/" target="_blank" rel="noopener noreferrer">FAO/INFOODS. Recipes: guidance on calculating nutrient values of cooked foods and mixed dishes.</a></li>
    <li id="ref5"><a href="https://www.fao.org/infoods/infoods/standards-guidelines/en/" target="_blank" rel="noopener noreferrer">FAO/INFOODS. Standards and guidelines, including converting units, denominators and expressions.</a></li>
    <li id="ref6"><a href="https://fdc.nal.usda.gov/data-documentation/" target="_blank" rel="noopener noreferrer">US Department of Agriculture. FoodData Central: data type documentation.</a></li>
    <li id="ref7"><a href="https://nin.res.in/rdabook/brief_note.pdf" target="_blank" rel="noopener noreferrer">ICMR-National Institute of Nutrition. Nutrient Requirements for Indians: RDA and EAR (2020), brief note.</a></li>
    <li id="ref8"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/approach/principles.html" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: principles underlying recommendations.</a></li>
    <li id="ref9"><a href="https://apps.apple.com/in/app/cronometer-calorie-counter/id1145935738" target="_blank" rel="noopener noreferrer">Apple India App Store. Cronometer: Calorie Counter listing.</a></li>
    <li id="ref10"><a href="https://www.myfood24.org/resources/faq/" target="_blank" rel="noopener noreferrer">myfood24. Frequently asked questions.</a></li>
    <li id="ref11"><a href="https://www.nutritics.com/usermanual" target="_blank" rel="noopener noreferrer">Nutritics. User manual.</a></li>
    <li id="ref12"><a href="https://www.esha.com/products/food-processor-nutrition-analysis-software/" target="_blank" rel="noopener noreferrer">Trustwell. Food Processor nutrition analysis software.</a></li>
    <li id="ref13"><a href="https://pubmed.ncbi.nlm.nih.gov/42309308/" target="_blank" rel="noopener noreferrer">Lemay DG et al. Evaluation of Large Language Models for Mapping Dietary Data to Food Databases. Journal of Nutrition (2026). doi:10.1016/j.tjnut.2026.101678.</a></li>
    <li id="ref14"><a href="https://doi.org/10.1108/NFS-08-2025-0268" target="_blank" rel="noopener noreferrer">Cushen SJ, O'Grady A, Geaney F. Comparing recipe nutrient calculations across nutrition analysis software for workplace menu planning. Nutrition &amp; Food Science (2026) 56(3):612–624.</a></li>
  </ol>
</article>
  `,
};

export default article;
