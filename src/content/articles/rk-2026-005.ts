import { Article } from "../../lib/types";

import methodsImg from "./article_images/rk-2026-005_fig01_methods.svg";
import pipelineImg from "./article_images/rk-2026-005_fig02_app_pipeline.svg";

const article: Article = {
  id: "RK-2026-005",
  title: "Dietary Assessment Apps: Measuring What People Eat",
  date: "2026-11-30",
  tags: ["#DietaryAssessment", "#NutritionApps", "#FoodScience", "#ArtificialIntelligence"],
  type: "report",
  template: "standard",
  readTime: "17 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `Learn how researchers record what people eat, what dietary apps can assist with, and how to judge food and portion estimates before using them as evidence.`,
  content: `
<article>
  <p>A participant says that lunch was two rotis, dal, vegetable sabzi and tea. A photograph shows the plate before eating. What should a researcher record? The photograph may show the rotis, but it cannot reveal the oil in the sabzi, the sugar in the tea or how much dal remained in the bowl. Even a simple question about lunch needs careful measurement.</p>
  <p>The <a href="${import.meta.env.BASE_URL}articles/RK-2026-004">previous article on scientific data</a> asked what each record represents. Here the record concerns <strong>food actually consumed by a person</strong>. An app may make the reporting easier, but the scientific question still determines what must be collected.</p>

  <h2>Learning objectives</h2>
  <p>After reading, you should be able to explain dietary assessment, select an appropriate recording method, describe how an app and AI can assist, and identify the checks needed before an app record is used in research or nutrition practice.</p>

  <h2>1. What is dietary assessment?</h2>
  <p><strong>Dietary assessment</strong> is the systematic collection of information about foods and drinks that a person consumes, or usually consumes, over a defined period. Depending on the question, the record may include the food name, ingredients, amount, preparation, meal time and dietary supplements. A study might ask what was eaten <em>yesterday</em>, what is eaten <em>across several selected days</em>, or how often certain foods are eaten <em>over months</em>. These are different measurements.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a>, <a href="#ref3">3</a></sup></p>
  <p>Suppose the participant ate dal on Monday but not on Tuesday. Monday's record describes that day; it does not establish the person's usual dal intake. A research design aimed at usual intake must account for day-to-day variation. The number and timing of observations depend on the study purpose and the method chosen.<sup><a href="#ref4">4</a>, <a href="#ref6">6</a></sup></p>
  <p>The first task is to establish <strong>what and how much was eaten</strong>. A later task matches those foods and quantities to composition data to estimate nutrients. Article 006 develops that second task. If the intake record omits the tea's sugar, a nutrient-analysis program cannot recover it merely by doing more precise arithmetic.</p>

  <h2>2. How is food intake recorded?</h2>
  <p>Return to the lunch. A researcher can ask the participant about it after the day ends, ask them to record it while eating, or ask about how often similar meals are usually eaten. Each approach creates a different kind of evidence.</p>
  <table class="science-table" data-id="rk005-table-01-methods">
    <caption>Table 1: Common dietary assessment methods and the question each can answer.</caption>
    <thead><tr><th scope="col">Method</th><th scope="col">What the participant does</th><th scope="col">Useful for</th><th scope="col">Main difficulty</th></tr></thead>
    <tbody>
      <tr><td><strong>24-hour recall</strong></td><td>Describes all foods and drinks consumed during a defined previous day or 24-hour period; an interviewer or structured system asks for details.</td><td>A detailed report of a recent day's intake</td><td>Forgotten items and uncertain portion sizes</td></tr>
      <tr><td><strong>Food record or diary</strong></td><td>Records foods and amounts as eating occurs over one or more selected days.</td><td>Current short-term intake with less reliance on memory</td><td>Recording burden and possible change in eating behaviour</td></tr>
      <tr><td><strong>Weighed food record</strong></td><td>Weighs foods served and, where possible, leftovers to estimate the amount eaten.</td><td>Detailed quantities in a feasible study or validation exercise</td><td>Equipment, time and participant burden</td></tr>
      <tr><td><strong>Food-frequency questionnaire (FFQ)</strong></td><td>Reports how often listed foods are usually eaten over a stated period, often a month or year.</td><td>Broad habitual patterns for foods included in the list</td><td>Memory, the chosen food list and uncertainty about amounts</td></tr>
      <tr><td><strong>Short screener</strong></td><td>Answers a few questions about selected foods or practices.</td><td>A focused question, such as usual fruit consumption</td><td>It does not describe the entire diet</td></tr>
    </tbody>
  </table>
  <p>The National Cancer Institute compares these methods in its Dietary Assessment Primer. Its descriptions distinguish the previous-day detail of a 24-hour recall, the real-time nature of a food record and the longer reference period of an FFQ. A weighed record can provide a stronger comparison for amounts in a small study, but the act of weighing may also affect what a participant chooses to eat.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a>, <a href="#ref3">3</a>, <a href="#ref4">4</a></sup></p>
  <figure class="science-figure" data-id="FIG-1" data-clean-src="${methodsImg}">
    <img src="${methodsImg}" alt="Three time windows: a 24-hour recall asks after eating about a recent day, a food record is completed while eating, and a food-frequency questionnaire asks about usual frequency over weeks or months." />
    <figcaption>Figure 1: Dietary methods look at different time windows. The choice depends on whether the research question concerns a recent day, selected recording days or a longer pattern.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a>, <a href="#ref3">3</a></sup></figcaption>
  </figure>

  <h2>3. What makes a dietary assessment method sound?</h2>
  <p>There is no single method that is best for every question. Begin by defining the population and the period of interest. Then state what counts as a food or drink entry and how amounts will be recorded. For the lunch example, a useful record distinguishes two rotis from one, asks whether the dal was a small or large serving, and checks what was actually eaten rather than only what was served. The protocol should also say how to record mixed dishes, snacks, water and supplements if they matter to the question.<sup><a href="#ref4">4</a></sup></p>
  <p>A structured <strong>24-hour recall</strong> often starts with a quick list of meals and foods, then asks for preparation and portion details, and finally checks for forgotten items. The US National Cancer Institute's <strong>ASA24</strong> tool uses a modified form of the USDA Automated Multiple-Pass Method. In a food record, the participant reports foods near the time of eating and reviews the day for anything missed. These are examples of defined procedures, not proof that every answer is complete.<sup><a href="#ref5">5</a></sup></p>
  <p>For an Indian study, the prompts and food list must make sense to the participants. A generic entry such as “curry” may hide whether the dish contains dal, meat, coconut, ghee or several vegetables. Locally familiar names, preparation questions and portion aids help the researcher obtain a description that can later be matched to an appropriate food or recipe. A cup, bowl or ladle is useful only when its size is clear enough for the intended analysis.</p>
  <p>Studies of usual intake need observations that reflect normal variation, including differences between days. Repeated recalls or records on suitably selected days can support analyses of group-level usual intake; a single day's report is not an individual's long-term average. Researchers should document the timing and completeness of each report and explain any exclusions or corrections.<sup><a href="#ref2">2</a>, <a href="#ref6">6</a></sup></p>
  <p><strong>Reporting standards serve another purpose.</strong> The STROBE-nut checklist helps authors describe nutritional epidemiology studies clearly, including how diet was assessed. It is a reporting guide; completing its checklist does not validate an instrument or correct a poorly collected record.<sup><a href="#ref7">7</a></sup></p>

  <h2>4. What is a dietary assessment app?</h2>
  <p>A dietary assessment app is a digital tool for entering, prompting, storing or reviewing reports of food intake. Some tools reproduce a research method, while others are designed mainly for personal food logging. A phone camera, barcode scanner or speech input may reduce typing. The app can also display a nutrient total, but that is a separate calculation based on the logged food and its database entry.</p>
  <p>These examples were available from their stated sources on 30 November 2026. Store features, access and subscriptions can change, and the examples serve different purposes.</p>
  <table class="science-table" data-id="rk005-table-02-tools">
    <caption>Table 2: Research and consumer tools that can collect dietary records.</caption>
    <thead><tr><th scope="col">Tool</th><th scope="col">Access and stated function</th><th scope="col">What a researcher still has to check</th></tr></thead>
    <tbody>
      <tr><td><strong>ASA24</strong></td><td>Researcher-configured 24-hour recalls or food records through a website that works on phones and computers.<sup><a href="#ref5">5</a>, <a href="#ref8">8</a></sup></td><td>Whether its available food descriptions, language and study setup fit the population.</td></tr>
      <tr><td><strong>MyFitnessPal</strong></td><td>India App Store listing for a consumer food diary; its listing describes search, barcode, meal-scan and voice features, with some features in paid tiers.<sup><a href="#ref9">9</a></sup></td><td>Food identity, portion entry, source of each food value and access to study data.</td></tr>
      <tr><td><strong>Cronometer</strong></td><td>India App Store listing for a food diary with nutrient tracking and food search.<sup><a href="#ref10">10</a></sup></td><td>Whether the relevant Indian foods and recipes have suitable entries.</td></tr>
      <tr><td><strong>Foodvisor</strong></td><td>India App Store listing describing photo, voice, text and barcode food logging.<sup><a href="#ref11">11</a></sup></td><td>How photo suggestions and portions perform on the meals in the proposed study.</td></tr>
    </tbody>
  </table>
  <p>ASA24 is an automated questionnaire, but automation alone does not make it an AI system. The three consumer apps are product examples, not interchangeable research instruments. An app-store description tells us which features a developer offers; a validation study asks whether the resulting records are fit for a particular scientific use.</p>

  <h2>5. How can AI help with an app record?</h2>
  <p>In the lunch photograph, an image model might suggest “roti,” “dal” and “vegetable dish.” Speech software might turn “I had two rotis and a bowl of dal” into text. A language model might help map a phrase such as “homemade mixed-vegetable sabzi” to candidate food descriptions. These suggestions can reduce entry work. They remain suggestions until someone checks the actual food and amount. A barcode is different: it retrieves a product entry from an identifier on the package; reading that code does not itself require an AI model.</p>
  <p><strong>Food recognition and portion measurement are separate tasks.</strong> Correctly naming dal does not reveal whether the participant ate 80 g or 200 g. A photograph may lack scale, hide ingredients under a sauce, or show food that was left uneaten. Before-and-after photographs, a known-size reference object, a measured household utensil or a participant's answer can add information, depending on the method. Even then, the recorded quantity may remain an estimate.<sup><a href="#ref12">12</a>, <a href="#ref15">15</a></sup></p>
  <figure class="science-figure" data-id="FIG-2" data-clean-src="${pipelineImg}">
    <img src="${pipelineImg}" alt="A person reports food by text, voice or photograph; an app suggests food names and portions; the person checks ingredients, amounts and leftovers; the reviewed record is saved for later nutrient analysis." />
    <figcaption>Figure 2: An AI-assisted entry still needs a check of ingredients, portions and leftovers. Only the reviewed intake record is ready for the nutrient-matching step in article 006.</figcaption>
  </figure>
  <p>The choice of AI model depends on the input: a photograph can support image recognition, spoken reporting needs speech recognition, and free text may need language processing. <a href="${import.meta.env.BASE_URL}articles/RK-2026-003">Article 003</a> explains how the research question determines the model task and the data needed to test it. A food scientist can specify the foods, portion measures and correct answers without training the model personally.</p>

  <h2>6. What can go wrong, and what should be considered?</h2>
  <p>Errors can arise before any nutrient value is calculated. The table follows the lunch example so that each failure has a practical check.</p>
  <table class="science-table" data-id="rk005-table-03-errors">
    <caption>Table 3: Intake-record errors and the checks they call for.</caption>
    <thead><tr><th scope="col">Possible error</th><th scope="col">What happens</th><th scope="col">Useful check</th></tr></thead>
    <tbody>
      <tr><td><strong>Omission</strong></td><td>The tea, its sugar or a later snack is never entered.</td><td>Ask about drinks, additions and foods between meals.</td></tr>
      <tr><td><strong>Wrong food</strong></td><td>A vegetable dish is matched to a similar-looking dish with different ingredients.</td><td>Confirm name, ingredients and preparation with the participant.</td></tr>
      <tr><td><strong>Wrong amount</strong></td><td>A full bowl is logged even though half was left over.</td><td>Record the amount consumed and how it was estimated.</td></tr>
      <tr><td><strong>Unrepresented foods</strong></td><td>A regional recipe has no suitable app entry.</td><td>Check local-food coverage and document substitutions.</td></tr>
      <tr><td><strong>Recording changes behaviour</strong></td><td>The participant eats differently because every item must be logged.</td><td>Consider this possibility when choosing food records and interpreting results.</td></tr>
      <tr><td><strong>Unequal access</strong></td><td>Some participants lack a suitable phone, connection, language option or confidence using the app.</td><td>Test usability in the intended population and provide an appropriate alternative.</td></tr>
    </tbody>
  </table>
  <p>Self-reported diet can be incomplete even when the app works as designed. A person may forget an item, estimate a portion poorly or change what they eat while recording it. Some errors may differ by participant group or type of meal. NCI's method guidance therefore treats measurement error as part of interpreting dietary evidence, not simply as a software fault.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a>, <a href="#ref6">6</a></sup></p>
  <p>Diet and meal photographs may also reveal personal information. A study must decide who can see records, where they are stored, how long they are retained and whether the participant agreed to the intended use. An ethics-approved protocol is needed where applicable; a general app account is not a substitute for research permission. The <a href="${import.meta.env.BASE_URL}articles/RK-2026-004">data-governance discussion in article 004</a> provides the broader context.<sup><a href="#ref14">14</a></sup></p>

  <h2>7. How should a food scientist evaluate an app?</h2>
  <p>Start with the decision the record will support. A tool used to describe broad meal patterns has different requirements from one used to estimate grams of a nutrient. Specify the age group, languages, foods, devices and setting before testing. Include ordinary mixed dishes and less common foods, not only meals that are easy to photograph.</p>
  <p>For a defined set of meals, collect a suitable <strong>comparison record</strong>, such as observed or weighed intake where feasible, or a carefully conducted recall when the study design calls for it. Keep the app and comparison periods aligned. Then review errors at several stages: Were any foods omitted or added? Were the foods named correctly? How far were the portion estimates from the comparison amounts? A single overall accuracy number cannot answer all three questions. Reference methods also have limitations, so the design and comparison method must be reported.<sup><a href="#ref13">13</a></sup></p>
  <p>A published example tested the computer-vision-assisted <strong>FRANI</strong> app among female youth in urban Ghana against weighed records and compared it with 24-hour recalls. The researchers reported both omitted foods and foods recorded that were not in the weighed record; neither method was error-free. The study is useful for seeing how a specific app can be evaluated with actual participants and meals. An Indian study would need its own assessment of local dishes, portions and users.<sup><a href="#ref12">12</a></sup></p>
  <p>Finally, inspect the errors that matter for the intended use and document the app version. If a feature, database or model changes, earlier results may no longer describe the current tool. For a research project, also check whether records can be exported with dates, food descriptions, portions, corrections and enough detail to audit the analysis. An app that is easy to use may still be unsuitable if its output cannot answer the scientific question.</p>

  <h2>8. Try it yourself: review a meal log</h2>
  <p>Use this invented case. At 13:00, a participant was served two rotis, dal, vegetable sabzi and tea with milk and sugar. They ate both rotis, about half the dal, all the sabzi and the tea. The app log contains: “two rotis, one bowl dal, vegetable curry, black tea.” A photograph was taken before eating.</p>
  <ol>
    <li><strong>Find the gaps:</strong> List the entries that are missing, misnamed or uncertain. Separate food-identity questions from amount questions.</li>
    <li><strong>Improve the record:</strong> Write five short questions you would ask the participant before accepting the meal entry. Include preparation and leftovers.</li>
    <li><strong>Choose a method:</strong> If your aim is to describe yesterday's intake, choose a 24-hour recall or food record and explain why. What would change if the aim were usual intake over several months?</li>
    <li><strong>Test an app:</strong> State what comparison record you would obtain, which errors you would count and which types of meals you would include.</li>
    <li><strong>Prepare for article 006:</strong> Identify which food names and quantities must be settled before nutrient values can be calculated.</li>
  </ol>

  <h2>In brief</h2>
  <p>Dietary assessment measures reported food intake over a defined time window. A recall, food record and FFQ answer different questions. Apps can help people report meals, and AI can suggest names or portions, but the resulting record still needs checks for missing foods, mixed-dish ingredients and amounts actually eaten. <strong>Choose the method from the scientific question, then test the app on the foods and people for whom its records will be used.</strong></p>

  <h2>References</h2>
  <ol>
    <li id="ref1"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/profiles/recall/" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: 24-hour Dietary Recall at a Glance.</a></li>
    <li id="ref2"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/profiles/record/" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: Food Record at a Glance.</a></li>
    <li id="ref3"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/profiles/questionnaire/" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: Food Frequency Questionnaire at a Glance.</a></li>
    <li id="ref4"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/profiles/table.html" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: Comparing Dietary Assessment Instruments.</a></li>
    <li id="ref5"><a href="https://epi.grants.cancer.gov/asa24/respondent/methodology.html" target="_blank" rel="noopener noreferrer">US National Cancer Institute. ASA24 Respondent Website Methodology.</a></li>
    <li id="ref6"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/approach/principles.html" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: Principles Underlying Recommendations.</a></li>
    <li id="ref7"><a href="https://strobe-nut.ugent.be/how-to-use/" target="_blank" rel="noopener noreferrer">STROBE-nut. How to Use the STROBE-nut Reporting Checklist.</a></li>
    <li id="ref8"><a href="https://epi.grants.cancer.gov/asa24/resources/system-requirements.html" target="_blank" rel="noopener noreferrer">US National Cancer Institute. ASA24 Website Requirements and Accessibility.</a></li>
    <li id="ref9"><a href="https://apps.apple.com/in/app/myfitnesspal-calorie-counter/id341232718" target="_blank" rel="noopener noreferrer">Apple India App Store. MyFitnessPal: Calorie Counter listing.</a></li>
    <li id="ref10"><a href="https://apps.apple.com/in/app/cronometer-calorie-counter/id1145935738" target="_blank" rel="noopener noreferrer">Apple India App Store. Cronometer: Calorie Counter listing.</a></li>
    <li id="ref11"><a href="https://apps.apple.com/in/app/foodvisor-ai-calorie-counter/id1064020872" target="_blank" rel="noopener noreferrer">Apple India App Store. Foodvisor: AI Calorie Counter listing.</a></li>
    <li id="ref12"><a href="https://pubmed.ncbi.nlm.nih.gov/39510723/" target="_blank" rel="noopener noreferrer">Gelli A et al. Computer vision-assisted dietary assessment through mobile phones in female youth in urban Ghana: validity against weighed records and comparison with 24-h recalls. American Journal of Clinical Nutrition (2024).</a></li>
    <li id="ref13"><a href="https://epi.grants.cancer.gov/dietary-assessment-primer/concepts/validation/" target="_blank" rel="noopener noreferrer">US National Cancer Institute. Dietary Assessment Primer: Key Concepts about Validation.</a></li>
    <li id="ref14"><a href="https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/ICMR_Ethical_Guidelines_2017.pdf" target="_blank" rel="noopener noreferrer">Indian Council of Medical Research. National Ethical Guidelines for Biomedical and Health Research Involving Human Participants (2017).</a></li>
    <li id="ref15"><a href="https://doi.org/10.1017/S0007114525000522" target="_blank" rel="noopener noreferrer">Cofre S et al. Validity and accuracy of artificial intelligence-based dietary intake assessment methods: a systematic review. British Journal of Nutrition (2025).</a></li>
  </ol>
</article>
  `,
};

export default article;
