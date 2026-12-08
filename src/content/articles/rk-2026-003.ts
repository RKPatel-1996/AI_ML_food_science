import { Article } from "../../lib/types";

import workflowImg from "./article_images/rk-2026-003_fig01_ml_workflow.svg";
import taskDataImg from "./article_images/rk-2026-003_fig02_task_to_data.svg";

const article: Article = {
  id: "RK-2026-003",
  title: "How Machine Learning Works: A Guide for Food Scientists",
  date: "2026-11-30",
  tags: ["#MachineLearning", "#FoodScience", "#DataCollection", "#ModelEvaluation"],
  type: "report",
  template: "standard",
  readTime: "18 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `Follow a bean-classification project from the scientific question to data collection, model development and independent testing. Learn what to ask an ML specialist before approving a tool.`,
  content: `
<article>
  <p>A food laboratory receives beans from several registered varieties. Staff can identify them, but examining a large shipment one bean at a time takes work. Could measurements help identify the variety of a new bean? That question gives the food scientist and a machine-learning (ML) specialist a shared starting point. The food scientist defines the varieties and checks the evidence. The specialist develops possible models. Together they decide whether a model works well enough for the intended task.</p>
  <p>A published example is the UCI Dry Bean dataset. Researchers used photographs of 13,611 beans to extract 16 numerical shape measurements for each bean and record its variety. <strong>The available ML dataset presents those measured features and variety labels in rows. A classifier that takes photographs directly would need photo inputs instead.</strong> The new photo-collection and testing plans below are hypothetical.<sup><a href="#ref1">1</a></sup></p>

  <h2>1. What does “learning” mean here?</h2>
  <p>A person might notice that some bean varieties tend to differ in size or outline. A conventional program could follow a rule written in advance, such as “if the measured length exceeds this value, choose variety A.” ML takes a different route: a procedure uses examples to <strong>fit a pattern that links available inputs to an output</strong>. The resulting pattern is held in a model. It does not give the computer a human understanding of beans; it gives the computer a way to make an estimate from new measurements.<sup><a href="#ref2">2</a></sup></p>
  <p>In the bean project, the desired output is a <strong>variety category</strong>. Each bean's measured shape provides possible inputs, and a variety record checked by the food scientist provides a known answer. Learning from inputs paired with known answers is called <strong>supervised learning</strong>. A model that predicts a category is a <strong>classifier</strong>. If the team instead wants to classify a new bean directly from a photograph, it must collect suitable photographs and verified labels. A model given only the published shape-measurement table does not automatically accept raw images.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a></sup></p>

  <h2>2. How does a supervised model come into being?</h2>
  <p>Start with one bean. The bean is a <strong>specimen</strong>. Its table row is an <strong>observation</strong>: measured values such as area and perimeter, plus the recorded variety. The measured inputs are <strong>features</strong>. The known variety is the <strong>target</strong>, also called a label. The complete collection of rows is a <strong>dataset</strong>.<sup><a href="#ref1">1</a>, <a href="#ref2">2</a></sup></p>
  <p>Several photographs of the same bean may produce several image records, but they still come from one specimen. To test on independent specimens, those records must stay together. Beans from the same lot may share conditions too, so the team must consider whether the lot also needs to stay together. <strong>The independent test unit is therefore at least the bean and may be the whole lot.</strong> If a treatment is assigned to lots, the lot is also the experimental unit, even when each bean is measured separately.<sup><a href="#ref8">8</a></sup></p>
  <p>The specialist chooses a learning <strong>algorithm</strong>, meaning a procedure for fitting a model to the examples. Some supervised algorithms repeatedly compare predictions with known answers and adjust numerical settings to reduce an error measure. Other algorithms fit patterns differently. The <strong>fitted model</strong> is the result of this training process, not the algorithm itself. The specialist may train several candidate models and compare them rather than assume that the most complex one is best.<sup><a href="#ref2">2</a></sup></p>
  <p>After training, the fitted classifier receives the measurements of an unfamiliar bean and returns a proposed variety. Applying a fitted model to a new case is called <strong>inference</strong>. This step normally uses the existing model without changing it. To check whether the prediction was correct, a person needs the bean's true variety established independently of the model.<sup><a href="#ref2">2</a></sup></p>

  <h2>3. How does the research question determine the ML task?</h2>
  <p>The bean-variety question asks for a category, so classification fits. A different scientific problem asks for a different output and different evidence. For example, a laboratory might want a quicker estimate of moisture content before a slower reference assay is complete. That is a <strong>numerical prediction</strong> task, often called regression. The scientist would need input measurements available at the time of estimation and reliable laboratory moisture values for training and testing. The inputs must not include the moisture result or a value calculated from it: that would disclose the answer the model is supposed to estimate.<sup><a href="#ref2">2</a>, <a href="#ref8">8</a></sup></p>
  <p>Suppose instead that a researcher has bean measurements but no verified variety names. A supervised variety classifier cannot be trained from those records alone. The specialist could use <strong>clustering</strong>, an unsupervised method that groups beans with similar measurements. The groups may suggest questions for further study, but a group is not automatically a registered variety or a biological finding.<sup><a href="#ref3">3</a></sup></p>
  <p>The same idea can be applied to dietary records. Suppose a study summarizes each participant's repeated reports using comparable measures, such as how often selected food groups are eaten. If no dietary-pattern labels have been assigned, an ML specialist could cluster participants whose recorded habits are similar. The food scientist would check whether the records cover the relevant days, whether foods and portions were defined consistently, and whether the resulting groups make nutritional sense. <strong>A cluster describes similarity in the chosen measurements; it does not establish a diagnosis, a cause or a person's health risk.</strong></p>
  <p>Other food-science tasks may call for different tools. A chatbot answering questions about food-safety documents might use an existing language model with approved sources and expert-reviewed test questions. A recipe recommender needs ingredient information, restrictions and a way to judge whether its suggestions are useful. Neither task is the same as fitting a bean classifier; using an existing language model does not require the food scientist to train one from scratch.<sup><a href="#ref10">10</a></sup></p>

  <table class="science-table" data-id="rk003-table-01-task-data">
    <caption>Table 1: Match the research purpose to an output and the evidence needed to check it.</caption>
    <thead><tr><th scope="col">Purpose</th><th scope="col">Likely task and output</th><th scope="col">Evidence to collect</th></tr></thead>
    <tbody>
      <tr><td>Identify a bean variety</td><td><strong>Classification:</strong> a variety name</td><td>Shape measurements or photographs from identified specimens, with verified variety labels</td></tr>
      <tr><td>Estimate moisture before an assay</td><td><strong>Regression:</strong> a value with units</td><td>Inputs available before the assay and independently measured moisture results</td></tr>
      <tr><td>Explore beans without variety labels</td><td><strong>Clustering:</strong> groups of similar records</td><td>Comparable measurements; expert interpretation of the groups afterwards</td></tr>
      <tr><td>Answer food-safety questions</td><td><strong>Document-based chatbot:</strong> a sourced answer</td><td>Current approved documents, representative questions and expert-checked answers</td></tr>
      <tr><td>Suggest suitable recipes</td><td><strong>Recommendation:</strong> ranked options</td><td>Recipe ingredients, stated needs or restrictions, and a way to review suitability</td></tr>
    </tbody>
  </table>

  <figure class="science-figure" data-id="FIG-2" data-clean-src="${taskDataImg}">
    <img src="${taskDataImg}" alt="Five output types and their evidence: a category needs verified labels, a number needs measured values, a document answer needs approved sources and test questions, similarity groups need comparable measurements, and ranked recipes need ingredients and restrictions." />
    <figcaption>Figure 2: The question sets the output; the output determines what evidence must be collected. Classification and regression use known targets; clustering begins without them. Each other output has its own tests.<sup><a href="#ref2">2</a>, <a href="#ref3">3</a>, <a href="#ref5">5</a></sup></figcaption>
  </figure>

  <h2>4. What should the food scientist hand to the specialist?</h2>
  <p>For the bean classifier, the food scientist first decides which varieties the tool should recognize and where it will be used. A dataset should then cover those varieties under relevant collection conditions. The scientist records how each bean was identified, how each feature was measured, its units and instrument, and whether any value is missing or uncertain. A <strong>data dictionary</strong> explains every field. Specimen IDs link repeated measurements or photographs to the same bean. This allows the specialist to see both the scientific meaning and the structure of the records.<sup><a href="#ref1">1</a>, <a href="#ref5">5</a></sup></p>
  <p>This distinction between records and specimens matters beyond food images. Imagine a <em>hypothetical</em> nutrition survey of 1,000 participants. An inventory says that 850 have a reported energy-intake record and 920 have a BMI measurement. Those two counts do not show which intake and BMI values belong to the same person. If the team wants to study their relationship or build a person-level prediction model, it needs linked participant records, clear measurement methods and a well-defined scientific question. A count of available measurements cannot supply those links.</p>
  <p>When records concern people, the scientist must also establish permission to use them and protect identifiable photographs or health information. For any project, the team should document the collection dates, site, missing data and range of cases represented. These details help the specialist judge whether the proposed inputs will be available in real use and whether important foods or participant groups are absent.<sup><a href="#ref5">5</a>, <a href="#ref7">7</a></sup></p>

  <h2>5. How are models trained, compared and finally tested?</h2>
  <p>Return to the proposed bean classifier. Before fitting a model, the team reserves some <strong>whole specimens</strong> for a final test. Every image or measurement from a reserved bean stays out of development. If the intended use involves new lots, the team may reserve whole lots as well. The remaining specimens provide training and validation cases. The exact proportions depend on the study; there is no required percentage split.<sup><a href="#ref4">4</a>, <a href="#ref8">8</a></sup></p>
  <p>The specialist prepares the training records. For instance, <strong>encoding</strong> means representing a text category in a form a method can process; it does not mean that every recorded category is a scientifically suitable input. The specialist also handles missing values using procedures learned from training data.<sup><a href="#ref8">8</a></sup></p>
  <p>They then fit candidate models on the training beans. Each candidate is compared with a <strong>baseline</strong>, a simple reference such as always predicting the most common variety. The baseline shows whether the new method adds useful performance.<sup><a href="#ref4">4</a></sup></p>
  <p>Next, the specialist uses different <strong>validation beans</strong> to compare candidates and make development choices. A model that fits familiar beans well but performs poorly on new beans is <strong>overfitting</strong>. The aim is <strong>generalization</strong>: useful predictions on relevant specimens the model has not seen. Validation helps select a candidate; it is not the final proof of performance.<sup><a href="#ref4">4</a></sup></p>
  <p>Only after those choices are fixed does the team check the chosen model on the reserved <strong>test beans</strong>. Test cases must remain independent. If photographs of one bean appear in both training and test sets, information from that specimen has crossed the boundary. This is a form of <strong>data leakage</strong>, which can make the test score too optimistic. Using the final test repeatedly to change the model also weakens that test. A new collection site or season may call for an additional independent evaluation in those conditions.<sup><a href="#ref4">4</a>, <a href="#ref8">8</a></sup></p>
  <p>A related but different problem is <strong>shortcut learning</strong>. Suppose every variety in the training photographs appears against a different background. The model might use the background colour instead of the bean's appearance. This can happen even when training and test specimens were separated correctly, if both sets share the same background pattern. Testing all varieties against varied backgrounds exposes that shortcut. Leakage concerns information that should not cross into model development or input; a shortcut is an unreliable pattern the model uses, even if the split itself is clean.<sup><a href="#ref11">11</a></sup></p>

  <figure class="science-figure" data-id="FIG-1" data-clean-src="${workflowImg}">
    <img src="${workflowImg}" alt="Six-step project flow: define purpose, collect verified cases, plan independent partitions and a baseline, fit candidates, validate and revise, then independently test and decide on use." />
    <figcaption>Figure 1: The bean project follows this sequence. Food-science expertise defines the question and reference answers; ML expertise fits candidate models; both are needed to decide what the independent test supports.<sup><a href="#ref2">2</a>, <a href="#ref4">4</a>, <a href="#ref5">5</a></sup></figcaption>
  </figure>

  <h2>6. What should you ask in an ML meeting?</h2>
  <p>The terms below are useful because each points to a scientific decision. Ask for the meaning in your own project, not only a technical definition.</p>
  <table class="science-table" data-id="rk003-table-02-terms">
    <caption>Table 2: A compact vocabulary for discussing a proposed model.</caption>
    <thead><tr><th scope="col">Term</th><th scope="col">Question for the specialist</th></tr></thead>
    <tbody>
      <tr><td><strong>Dataset; observation; independent unit</strong></td><td>What is one row, what is one specimen or person, and which records are linked?</td></tr>
      <tr><td><strong>Feature; target</strong></td><td>Which inputs will be available at use time? How was the known answer established?</td></tr>
      <tr><td><strong>Algorithm; fitted model</strong></td><td>Which procedure produced this model, and which exact version are we testing?</td></tr>
      <tr><td><strong>Training; inference</strong></td><td>When is the model fitted, and does routine use change it?</td></tr>
      <tr><td><strong>Baseline; validation; test</strong></td><td>What simple method is the comparator, what guided selection, and what stayed untouched until final testing?</td></tr>
      <tr><td><strong>Overfitting; generalization</strong></td><td>How does performance on new specimens compare with training results and the intended setting?</td></tr>
      <tr><td><strong>Leakage; shortcut</strong></td><td>Did related cases or answer-derived information cross the split? Could the model rely on an irrelevant cue?</td></tr>
    </tbody>
  </table>

  <h2>7. How do you judge the final model before approval?</h2>
  <p><strong>Agree on the test before seeing its result.</strong> For the bean tool, state the varieties, instruments and settings in which it will be used, the mistakes that matter most, and the performance needed to improve on the baseline. Ask for the exact model version, how test beans were selected, and whether any specimen or near-duplicate image appeared during development. A high training score is not an approval result.<sup><a href="#ref4">4</a>, <a href="#ref5">5</a></sup></p>
  <p>For a classifier, ask for a <strong>confusion matrix</strong>: a table comparing each bean's verified variety with the variety the model predicted. It shows which varieties are confused with which others. Overall accuracy is the share of all predictions that were correct, but it can conceal weak results for an uncommon variety.<sup><a href="#ref9">9</a></sup></p>
  <p>Consider an <em>illustrative test example, not a published result</em>. Of 20 verified Seker beans, the model identifies 15 as Seker. Its <strong>recall for Seker</strong> is 15 out of 20: it found 75% of the true Seker beans. Suppose the model labels 25 beans as Seker and only 15 really are. Its <strong>precision for Seker</strong> is 15 out of 25: 60% of its Seker predictions are correct. Both numbers matter if missing a variety and falsely naming another variety have different costs.<sup><a href="#ref9">9</a></sup></p>
  <p>Use measures suited to other tasks. For a moisture estimator, compare predictions with laboratory results and report the size of errors in moisture units, including where the errors are largest. For a document-based chatbot, have food-science experts check factual answers, source citations, out-of-scope questions and responses that should be declined or referred. Compare each tool only with a relevant baseline and its own intended purpose.<sup><a href="#ref5">5</a>, <a href="#ref10">10</a></sup></p>
  <p>Review failures by variety and by relevant conditions such as new devices, backgrounds, sites or seasons. Record the test data, model version, results, known limits and approved use. If the specialist changes the model after the final test, that result now helped development; the changed version needs a fresh independent test. The decision is whether the evidence supports <em>this use in these conditions</em>, not whether ML works in general.<sup><a href="#ref4">4</a>, <a href="#ref5">5</a></sup></p>

  <h2>8. What changes when the question concerns nutrition or health?</h2>
  <p>Identifying a bean variety is a bounded task. Estimating nutrient intake from a meal photograph adds other questions: what ingredients and quantities were used, what portion was eaten, and which food-composition values apply? Correct food labels alone do not supply those measurements. A model built for variety identification cannot be approved for nutrient estimation simply because both tasks involve food.</p>
  <p>Predicting a person's future health outcome is a further step. The scientist must define the outcome, time horizon and population; collect suitable earlier inputs and reliable follow-up; protect personal data; and examine performance in an independent setting. A risk prediction reflects patterns in the studied population. It does not establish that changing one food will change an individual's outcome. TRIPOD+AI gives reporting guidance for health prediction models, and WHO emphasizes appropriate oversight and protection of health data.<sup><a href="#ref6">6</a>, <a href="#ref7">7</a></sup></p>

  <h2>9. What can still limit a well-tested model?</h2>
  <p>Incorrect labels and inconsistent measurements can distort the pattern learned during training. A dataset may omit varieties, recipes, devices or populations encountered later. Even an independent test covers only the conditions it includes. Models also require maintenance when sources, practices or populations change. The food scientist should keep checking whether the tool still answers the original question, whether its errors remain acceptable and whether a simpler measurement or rule would serve the purpose more clearly.<sup><a href="#ref5">5</a>, <a href="#ref7">7</a>, <a href="#ref11">11</a></sup></p>

  <h2>10. Try it yourself: prepare a project brief</h2>
  <p>Choose the bean-variety project or another food-science task. Copy the headings below into a one-page brief for an ML specialist. Use a hypothetical project and fill each field with a concrete answer. If a field cannot yet be completed, state what must be measured or decided first.</p>
  <ol>
    <li><strong>Scientific purpose and user:</strong> Who needs the result, and what decision will it support?</li>
    <li><strong>Input and output:</strong> What information will be available when the tool is used, and what exactly should it return?</li>
    <li><strong>Unit and records:</strong> What is one specimen or participant? Can several records come from the same unit?</li>
    <li><strong>Reference answer:</strong> Who will verify the variety, measured value or correct document-based response?</li>
    <li><strong>Collection plan:</strong> Which settings, instruments, foods or people must be represented? What units and metadata will be recorded?</li>
    <li><strong>Independent test:</strong> Which units will be reserved, and how will related records stay together?</li>
    <li><strong>Approval rule:</strong> What baseline and errors will be reviewed? What result would make the proposed use unacceptable?</li>
    <li><strong>Limits and oversight:</strong> Which uses are outside the project, and who will review failures and data protection?</li>
  </ol>

  <h2>In brief</h2>
  <p>The food scientist defines a worthwhile question, identifies the independent units and supplies trustworthy evidence. The ML specialist uses suitable methods to fit and compare models. Both examine the final version on new cases before deciding where it may be used. <strong>The question determines the task; the task determines the data; the intended use determines the test.</strong></p>

  <h2>References</h2>
  <ol>
    <li id="ref1"><a href="https://archive.ics.uci.edu/dataset/602/dry" target="_blank" rel="noopener noreferrer">UCI Machine Learning Repository. Dry Bean dataset.</a></li>
    <li id="ref2"><a href="https://developers.google.com/machine-learning/intro-to-ml/supervised" target="_blank" rel="noopener noreferrer">Google for Developers. Introduction to Machine Learning: Supervised Learning.</a></li>
    <li id="ref3"><a href="https://scikit-learn.org/stable/modules/clustering.html" target="_blank" rel="noopener noreferrer">scikit-learn. Clustering documentation.</a></li>
    <li id="ref4"><a href="https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets" target="_blank" rel="noopener noreferrer">Google for Developers. Datasets: Dividing the original dataset.</a></li>
    <li id="ref5"><a href="https://airc.nist.gov/airmf-resources/airmf/5-sec-core/" target="_blank" rel="noopener noreferrer">NIST. AI Risk Management Framework: Core.</a></li>
    <li id="ref6"><a href="https://www.tripod-statement.org/scope/" target="_blank" rel="noopener noreferrer">TRIPOD Statement. Scope of TRIPOD+AI.</a></li>
    <li id="ref7"><a href="https://www.who.int/news/item/19-10-2023-who-outlines-considerations-for-regulation-of-artificial-intelligence-for-health" target="_blank" rel="noopener noreferrer">World Health Organization. Considerations for regulation of AI for health (2023).</a></li>
    <li id="ref8"><a href="https://scikit-learn.org/stable/common_pitfalls.html" target="_blank" rel="noopener noreferrer">scikit-learn. Common pitfalls and recommended practices.</a></li>
    <li id="ref9"><a href="https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall" target="_blank" rel="noopener noreferrer">Google for Developers. Classification: Accuracy, recall and precision.</a></li>
    <li id="ref10"><a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" target="_blank" rel="noopener noreferrer">NIST. Artificial Intelligence Risk Management Framework: Generative AI Profile (2024).</a></li>
    <li id="ref11"><a href="https://doi.org/10.1038/s42256-020-00257-z" target="_blank" rel="noopener noreferrer">Geirhos R et al. Shortcut learning in deep neural networks. Nature Machine Intelligence (2020).</a></li>
  </ol>
</article>
  `,
};

export default article;
