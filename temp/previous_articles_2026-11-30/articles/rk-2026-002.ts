import { Article } from "../../lib/types";

import figure1Img from "./article_images/rk-2026-002_fig01_data_to_model.svg";
import figure2Img from "./article_images/rk-2026-002_fig02_rules_vs_learning.svg";
import figure3Img from "./article_images/rk-2026-002_fig03_features_labels.svg";
import figure4Img from "./article_images/rk-2026-002_fig04_three_tasks.svg";
import figure5Img from "./article_images/rk-2026-002_fig05_split_evaluation.svg";

const article: Article = {
  id: "RK-2026-002",
  title: "From Health Data to Machine Learning: How Computers Learn from Examples",
  date: "2026-11-26",
  tags: ["#MachineLearning", "#HealthData", "#FoodScience", "#ModelValidation"],
  type: "report",
  template: "standard",
  readTime: "23 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `How does a research question become a machine-learning task? Using health-data and Dry Bean examples, students learn to identify features and labels, distinguish classification from regression and clustering, and judge whether a model generalizes to new observations.`,
  content: `
<article>
  <p>Health datasets contain observations such as age, body mass index (BMI), reported dietary energy and fasting glucose. Describing those observations is valuable, but prediction asks a further question: <strong>Can patterns learned from existing records help estimate an outcome for a new observation?</strong></p>
  <p>The National Health and Nutrition Examination Survey (NHANES) provides a familiar health-data example. The documented UCI Dry Bean dataset provides a food-science example in which measured bean shapes and registered varieties can illustrate features, labels and model evaluation.</p>

  <h2>1. From a data table to a question a computer can learn</h2>
  <p>A dataset is a collection of recorded observations. In a familiar health table, a row might represent one participant and columns might describe age, a dietary measurement or a clinical observation. Such a table can support descriptive questions: <em>How many records contain a measurement?</em> <em>How is reported energy intake distributed?</em> <em>What proportion of observations belongs to a selected group?</em></p>
  <p>A machine-learning project begins only after we define a different, learnable task. For example, <em>could selected recorded measurements help estimate a particular measured outcome in other appropriately comparable records?</em> We must decide what the inputs are, what outcome we want to estimate, and how we would know whether the estimate was useful. The outcome has to be defined before choosing an algorithm.</p>

  <figure class="science-figure" data-id="FIG-1" data-clean-src="${figure1Img}">
    <img src="${figure1Img}" alt="Conceptual progression from observed participant records through a defined scientific question and labeled training examples to evaluation on new observations." />
    <figcaption>Figure 1: From recorded measurements to a defined prediction question, training examples and evaluation on new observations.</figcaption>
  </figure>

  <h3>A proposed NHANES question</h3>
  <p>Suppose a researcher proposes using <strong>age</strong> and <strong>reported Day-1 dietary energy</strong> to estimate a participant's <strong>recorded BMI</strong>. The first two measurements would be candidate inputs and the recorded BMI would be the outcome to estimate. That outcome differs from future obesity or diabetes. One reported day is also a poor measure of usual long-term intake, and many determinants of BMI are absent from these two inputs.</p>
  <p>There is a further practical obstacle. A graph displaying total observation counts does not contain the participant-level pairs needed to train this hypothetical model. Before modelling, one would need appropriately linked records, eligible participants, reliable labels, a defensible analysis design and a plan to evaluate the model. NHANES also uses complex survey sampling, which matters when interpreting or generalizing results.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup></p>
  <p>A dataset provides possible measurements; a clearly defined question determines what a model is asked to predict.</p>

  <h2>2. What is machine learning, and how is it related to AI?</h2>
  <p><strong>Artificial intelligence (AI)</strong> is a broad field of developing systems that perform tasks such as reasoning, recognition, planning and decision support. <strong>Machine learning (ML)</strong> is one approach within that field: computer systems adjust models using data in order to perform learned tasks or improve their predictions. <strong>Deep learning</strong> is a family of ML methods based on multilayer neural networks. A conversational chatbot is one AI application, not the definition of AI.<sup><a href="#ref3">3</a></sup><sup><a href="#ref4">4</a></sup></p>
  <p>It is imprecise to say that uploading data automatically <em>generates AI</em>. A researcher chooses a task and learning method, supplies suitable examples, fits a model and evaluates its behavior. The fitted model can then form part of an AI application.</p>
  <dl>
    <dt><strong>Algorithm</strong></dt>
    <dd>A defined computational procedure. In ML, a training algorithm adjusts a model using examples and a learning objective.</dd>
    <dt><strong>Model</strong></dt>
    <dd>The fitted mathematical or computational representation produced or configured through training; it can be used on new inputs.</dd>
    <dt><strong>Training</strong></dt>
    <dd>The process of using training examples to adjust model parameters or learned structure.</dd>
    <dt><strong>Prediction (inference)</strong></dt>
    <dd>Applying the trained model to an input to produce an estimated category, number or other output.</dd>
    <dt><strong>Evaluation</strong></dt>
    <dd>Assessing whether a model's outputs agree sufficiently with trustworthy reference information on appropriate examples.</dd>
  </dl>

  <h3>Two paths to the same food-related task</h3>
  <p>Consider the recorded meal: <em>“Oatmeal with a banana.”</em> Suppose the question is simply whether the <em>text mentions fruit</em>. One program could follow a human-written word-list rule. A supervised ML model could instead learn from many meal records already labeled as mentioning fruit or not mentioning fruit. Both might return the same category for this example, but their decision processes differ.</p>
  <figure class="science-figure" data-id="FIG-2" data-clean-src="${figure2Img}">
    <img src="${figure2Img}" alt="Comparison of a fruit-name matching rule and a learning-based classifier applied to the same hypothetical oatmeal-with-banana dietary entry." />
    <figcaption>Figure 2: A word-list rule and a learned classifier can approach the same food-record question differently.</figcaption>
  </figure>
  <p>A hand-written rule may be easy to inspect but can miss spelling variants or a phrase such as <em>“without banana.”</em> A learned model might recognize additional patterns but may also learn incorrect shortcuts from poor examples. Neither establishes what was actually eaten when the dietary record is incomplete or inaccurate. <strong>Not every useful food-analysis program uses ML, and not every ML model is better than a well-designed rule.</strong></p>

  <h2>3. What are features, labels and training examples?</h2>
  <p>In <strong>supervised learning</strong>, each training example contains input information and a known reference answer. The inputs are called <strong>features</strong>; the reference answer is called the <strong>label</strong> or <strong>target</strong>. The learning algorithm uses many examples to estimate a relationship between features and the target.</p>
  <p>The <strong>UCI Dry Bean dataset</strong> provides a food-science example with documented measurements. It describes images of 13,611 individual beans belonging to seven registered varieties. Image processing produced 16 shape-related features, and each record includes a variety class for supervised classification.<sup><a href="#ref5">5</a></sup></p>

  <figure class="science-figure" data-id="FIG-3" data-clean-src="${figure3Img}">
    <img src="${figure3Img}" alt="Schematic segmented bean with area and major axis, alongside a record that identifies Area, Perimeter and MajorAxisLength as input features and Class as a supervised-learning label." />
    <figcaption>Figure 3: Image-derived shape measurements are possible input features; the registered bean variety is the known class label.</figcaption>
  </figure>

  <table class="science-table" data-id="rk-2026-002-table-1">
    <caption>Table 1: Examples of variable roles in the documented Dry Bean dataset.</caption>
    <thead>
      <tr><th scope="col">Variable</th><th scope="col">Meaning</th><th scope="col">ML role</th></tr>
    </thead>
    <tbody>
      <tr><td><code>Area</code></td><td>Image area of a segmented bean</td><td>Candidate input feature</td></tr>
      <tr><td><code>Perimeter</code></td><td>Outline length of the segmented bean</td><td>Candidate input feature</td></tr>
      <tr><td><code>MajorAxisLength</code></td><td>A length-related shape measurement</td><td>Candidate input feature</td></tr>
      <tr><td><code>Class</code></td><td>Recorded registered bean variety</td><td>Reference label for classification</td></tr>
    </tbody>
  </table>

  <h3>How would the model learn?</h3>
  <ol>
    <li><strong>Read the training examples:</strong> each bean has measured features and a recorded variety.</li>
    <li><strong>Fit a classifier:</strong> the learning algorithm adjusts a model to associate patterns in those measurements with the known varieties.</li>
    <li><strong>Give it a new bean:</strong> supply the same kinds of measurements without showing the variety label.</li>
    <li><strong>Obtain a prediction:</strong> the model assigns an estimated variety; the estimate may be wrong.</li>
    <li><strong>Check the estimate:</strong> compare predictions against reference labels on appropriately held-out beans.</li>
  </ol>
  <p>Training need not involve photographs being shown directly to the model. In the Dry Bean dataset, image processing has already transformed photographs into numerical shape descriptors. The classifier can learn from those numbers. The data pipeline and the learning algorithm perform different jobs.</p>

  <h2>4. Three questions lead to three kinds of ML task</h2>
  <p>Dry Bean measurements can illustrate <strong>classification</strong>, <strong>regression</strong> and <strong>clustering</strong>. The research question determines which output is useful.</p>

  <figure class="science-figure" data-id="FIG-4" data-clean-src="${figure4Img}">
    <img src="${figure4Img}" alt="Side-by-side conceptual comparison of classification as predicting a bean variety category, regression as estimating a continuous shape measurement, and clustering as grouping beans by similarity without variety labels." />
    <figcaption>Figure 4: Classification assigns a bean variety, regression estimates a numerical measurement, and clustering groups specimens by similarity.</figcaption>
  </figure>

  <table class="science-table" data-id="rk-2026-002-table-2">
    <caption>Table 2: Choosing a learning approach from the intended scientific question.</caption>
    <thead>
      <tr><th scope="col">Task</th><th scope="col">Example question</th><th scope="col">Output</th><th scope="col">Learning type</th></tr>
    </thead>
    <tbody>
      <tr><td>Classification</td><td>Which registered bean variety does an unfamiliar specimen resemble?</td><td>One of the defined categories</td><td>Supervised: varieties are known in training</td></tr>
      <tr><td>Regression</td><td>Can selected measurements estimate a continuous shape property such as perimeter?</td><td>A numerical estimate with error</td><td>Supervised: the numerical target is known in training</td></tr>
      <tr><td>Clustering</td><td>Which specimens group together based on shape similarities when variety labels are hidden?</td><td>Data-derived groups</td><td>Unsupervised: grouping does not use variety labels</td></tr>
    </tbody>
  </table>

  <h3>Classification: answering a category question</h3>
  <p>A classifier uses examples with known categories and learns to assign categories to new inputs. In the Dry Bean case, the categories are registered bean varieties, not grades of nutritional quality. A prediction is useful only to the extent that the classifier performs adequately on specimens it did not train on.</p>
  <h3>Regression: estimating a numerical measurement</h3>
  <p>Regression estimates a continuous quantity rather than a category. The presentation uses relationships between measured bean characteristics to introduce numerical fitting and error. For example, area and perimeter may be analyzed together. A fitted curve on the same observations is a <em>description of those observations</em>; it does not by itself establish performance on new specimens. The target must be defined, and predictive error must be evaluated separately.</p>
  <h3>Clustering: finding groups without the target labels</h3>
  <p>Clustering organizes observations by a chosen mathematical notion of similarity. If variety labels are hidden, a clustering method can group beans according to measured shapes. The resulting groups should not automatically be treated as the actual registered varieties. A cluster is a computational grouping, not a biological or commercial identity verified by the algorithm alone.</p>
  <p><strong>Remember:</strong> Classification predicts a category; regression estimates a number; clustering looks for structure in observations without using category labels to train the grouping.</p>

  <h2>5. Training, validation and testing: how do we know the model learned?</h2>
  <p>A model may fit its training examples well while making poor predictions for new examples. A model that performs beyond its training records is said to <strong>generalize</strong>. To assess generalization, researchers separate data used for fitting from data used for model selection and final evaluation. The exact division depends on the study design and available data; no single split ratio is required for every problem.<sup><a href="#ref6">6</a></sup></p>

  <figure class="science-figure" data-id="FIG-5" data-clean-src="${figure5Img}">
    <img src="${figure5Img}" alt="One documented dataset divided into training examples for parameter fitting, validation examples for model selection, and held-out test examples for final evaluation." />
    <figcaption>Figure 5: Training fits the model, validation supports model selection, and held-out test data provide a final evaluation.</figcaption>
  </figure>

  <dl>
    <dt><strong>Training set</strong></dt>
    <dd>Examples used to fit the model's adjustable parameters.</dd>
    <dt><strong>Validation set</strong></dt>
    <dd>Examples used during development to compare possible models, features or training settings without fitting on those examples.</dd>
    <dt><strong>Held-out test set</strong></dt>
    <dd>Examples reserved for an independent final check after model development decisions have been made.</dd>
  </dl>
  <p>Care is needed when splitting food or health observations. Measurements originating from the same participant, source image, specimen or related experimental unit can be correlated. A careless division may place near-duplicate information in both training and test sets. This is a form of <strong>data leakage</strong>: evaluation then becomes more optimistic than it would be on genuinely new examples. The split must match the real situation in which the model will be used.</p>

  <h3>Overfitting: memorization is not reliable learning</h3>
  <p><strong>Overfitting</strong> occurs when a model captures details or noise specific to its training data that do not generalize well. For example, a bean classifier trained on images from one camera could learn camera-specific cues rather than robust shape information. It might then appear accurate on familiar images while failing on beans photographed under other conditions.<sup><a href="#ref7">7</a></sup></p>
  <p>The solution is not simply to choose the most complicated algorithm. Researchers should inspect the data, keep a fair evaluation procedure, compare against reasonable baselines, examine errors and validate the model for its intended use. A useful comparison is whether the learned method adds value beyond a straightforward rule or conventional analysis.</p>

  <h2>6. What does this mean for nutrition research?</h2>
  <p>Features, outcomes and validation matter just as much when the question concerns food or nutrition:</p>
  <ul>
    <li><strong>Dietary assessment:</strong> a classifier may identify food categories in an image or a written record. Estimating portion sizes and nutrients involves additional measurements, databases and uncertainty; identifying an item alone does not establish its nutrient intake.</li>
    <li><strong>Food quality:</strong> measurements of size, shape, color or chemical composition can be candidate features for a carefully defined quality-related prediction. Morphological bean variety recognition does not establish nutritional quality.</li>
    <li><strong>Nutrition and health:</strong> documented dietary and clinical measurements may support a proposed predictive study. A measured association or a model output is not proof that changing diet will cause a health outcome.</li>
    <li><strong>Personalized nutrition:</strong> individual predictions require appropriate data, external validation, assessment of fairness and careful interpretation.</li>
  </ul>
  <p>These applications also raise questions about privacy, consent, differences across populations and accessibility.</p>

  <h2>7. Try it yourself: test a model's explanation</h2>
  <p>Give a text-based AI assistant this prompt: <em>“A public dataset contains measured shapes for 13,611 beans from seven registered varieties. Explain how to predict bean variety, and tell me whether the same data prove which variety is most nutritious.”</em> Compare its answer with the <a href="https://archive.ics.uci.edu/dataset/602/dry%2Bbean" target="_blank" rel="noopener noreferrer">UCI Dry Bean dataset description</a>.</p>
  <ol>
    <li>Identify the input features, the known class label and the output of the proposed classifier.</li>
    <li>Ask the assistant how it would check predictions on unfamiliar beans. Look for separation of training and test examples.</li>
    <li>Mark any nutritional claim that the documented shape measurements cannot support.</li>
    <li>Rewrite one sentence from the response so that it matches the dataset and its limits.</li>
  </ol>
  <p><strong>Check yourself:</strong> How would the question and output change if the goal were to estimate bean perimeter rather than identify variety?</p>

  <h2>Takeaway: data become useful ML only through a defined, evaluated task</h2>
  <p>The essential sequence is to define the scientific question, choose features and a meaningful target, prepare suitable data, fit a model, test it on appropriate new examples, and interpret its errors. Machine learning can assist analysis and prediction, while explanation of causes and decisions about interventions require further evidence.</p>

  <h2>References</h2>
  <p>The Dry Bean example uses the public UCI dataset description; the NHANES example uses CDC documentation. The diagrams explain model tasks and evaluation stages.</p>
  <ol>
    <li id="ref1"><a href="https://wwwn.cdc.gov/Nchs/Data/Nhanes/Public/2017/DataFiles/DR1TOT_J.htm" target="_blank" rel="noopener noreferrer">CDC/NCHS. NHANES 2017–2018: Day-1 dietary intake documentation (DR1TOT_J).</a></li>
    <li id="ref2"><a href="https://wwwn.cdc.gov/nchs/nhanes/tutorials/SampleDesign.aspx" target="_blank" rel="noopener noreferrer">CDC/NCHS. NHANES Tutorials: Sample Design.</a></li>
    <li id="ref3"><a href="https://csrc.nist.gov/glossary/term/artificial_intelligence" target="_blank" rel="noopener noreferrer">NIST. Glossary: Artificial Intelligence.</a></li>
    <li id="ref4"><a href="https://csrc.nist.gov/glossary/term/ml" target="_blank" rel="noopener noreferrer">NIST. Glossary: Machine Learning.</a></li>
    <li id="ref5"><a href="https://archive.ics.uci.edu/dataset/602/dry%2Bbean" target="_blank" rel="noopener noreferrer">UCI Machine Learning Repository. Dry Bean dataset (2020), DOI 10.24432/C50S4B.</a></li>
    <li id="ref6"><a href="https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets" target="_blank" rel="noopener noreferrer">Google for Developers. Machine Learning Crash Course: Dividing Datasets.</a></li>
    <li id="ref7"><a href="https://developers.google.com/machine-learning/crash-course/overfitting/overfitting" target="_blank" rel="noopener noreferrer">Google for Developers. Machine Learning Crash Course: Overfitting.</a></li>
  </ol>
</article>
  `,
};

export default article;
