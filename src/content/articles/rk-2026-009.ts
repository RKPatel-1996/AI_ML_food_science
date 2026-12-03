import { Article } from "../../lib/types";
import figure1Img from "./article_images/rk-2026-009_fig01_choose_task.png";
import figure2Img from "./article_images/rk-2026-009_fig02_hugging_face_ecosystem.png";
import figure3Img from "./article_images/rk-2026-009_fig03_three_computer_vision_tasks.png";
import figure4Img from "./article_images/rk-2026-009_fig04_foodai_case_study.png";
import figure5Img from "./article_images/rk-2026-009_fig05_portion_estimation_limits.png";
import figure6Img from "./article_images/rk-2026-009_fig06_model_selection_checklist.png";

const article: Article = {
  id: "RK-2026-009",
  title: "Exploring AI Models for Food and Nutrition Science: Hugging Face, FoodAI and Computer Vision",
  date: "2026-12-02",
  tags: ["#HuggingFace", "#FoodRecognition", "#ComputerVision", "#FoodAI", "#ModelEvaluation"],
  type: "report",
  template: "standard",
  readTime: "27 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `Food-science students need to identify the right AI task before selecting a model. This article explains how to explore models, datasets and Spaces on Hugging Face; compares classification, detection and segmentation; and examines the published FoodAI research example. Food-101, FoodLens and Nutrition5k illustrate why dataset coverage, portion measurements and independent validation matter when applying AI to nutrition questions.`,
  content: `
<article>
  <p><strong>Why this article matters.</strong> A student takes a photograph of an Indian lunch containing rice, dal, mixed vegetable sabzi and curd. One program might name the meal; another might locate each food; a third might outline the visible food regions. None of those outputs, by itself, tells the student how many grams were eaten or how much protein was consumed. Before choosing a program, the student must decide which scientific question it is supposed to answer.</p>
  <p>This article develops the practical AI-tools component of <strong>MSC-FNS-106, Unit II: Artificial Intelligence in Nutrition</strong>. It introduces the types of AI models food scientists may encounter, explains how to explore models and datasets on <strong>Hugging Face</strong>, and examines <strong>FoodAI</strong> as a published application of food-image recognition. It builds on the classification and regression concepts in Article 002 and the dietary-intake measurement problems in Article 003, without repeating their full treatments.</p>
  <p><strong>Central principle:</strong> choose the scientific task, examine the training data, verify the output against an appropriate reference, and only then decide whether a model is useful. A convincing demonstration is not equivalent to independent scientific validation.<sup><a href="#ref1">1</a></sup><sup><a href="#ref3">3</a></sup></p>

  <h2>Learning objectives</h2>
  <p>After studying this article, students should be able to:</p>
  <ol>
    <li>Distinguish an AI task, a trained model, a dataset, a model card, an interactive demonstration and a deployed application.</li>
    <li>Match food-science questions to computer-vision, text, audio and tabular learning tasks.</li>
    <li>Explain how image classification differs from object detection and image segmentation.</li>
    <li>Locate relevant models, datasets and Spaces on Hugging Face and critically read their documentation.</li>
    <li>Describe what the published FoodAI work demonstrates about food recognition and food logging, without treating recognition as portion measurement.</li>
    <li>Explain how cuisine coverage, data labels, physical measurements and validation design affect model suitability.</li>
    <li>Design an evidence-based checklist for evaluating a model before using it in food or nutrition research.</li>
  </ol>

  <figure class="science-figure" data-id="FIG-1" data-clean-src="${figure1Img}">
    <img src="${figure1Img}" alt="Five independent food-science examples connect research questions to image classification, tabular classification, tabular regression, speech recognition and text classification." />
    <figcaption>Figure 1: Choosing an AI task from a food-science research question. Different inputs and target outputs require different computational tasks; the illustration does not establish that any particular model has been validated for these uses.</figcaption>
  </figure>

  <h2>1. Different things: task, model, dataset and application</h2>
  <p>Descriptions such as <em>AI can recognize foods</em> are incomplete. To interpret such a statement, first ask what was provided to the system, what the system returned and how the returned answer was evaluated. These questions lead to distinct concepts.</p>
  <dl>
    <dt><strong>Task</strong></dt>
    <dd>The computational problem being solved, such as assigning an image label, detecting food locations, estimating a continuous value or transcribing speech.</dd>
    <dt><strong>Model</strong></dt>
    <dd>A trained computational system that uses input features to produce a task-specific output. The model's parameters have been learned from a training process; they are not a database of verified facts about every possible food.</dd>
    <dt><strong>Dataset</strong></dt>
    <dd>A collection of examples and, for supervised tasks, corresponding reference labels or measurements. Dataset composition strongly influences what a model can learn and which populations or foods it can handle.</dd>
    <dt><strong>Model card or dataset card</strong></dt>
    <dd>Documentation describing intended use, provenance, evaluations, limitations and potentially licensing or permissions. Such cards are helpful but can be incomplete or self-reported.</dd>
    <dt><strong>Space or demonstration</strong></dt>
    <dd>An interactive interface for trying a system. A successful demonstration reveals something about an example interaction, not necessarily performance over a representative independent dataset.</dd>
    <dt><strong>Application</strong></dt>
    <dd>A broader product or research workflow that may combine a model with a camera, a user interface, food databases, user corrections and other components.</dd>
  </dl>
  <p>Consider a food photo containing several dishes. <strong>Image classification</strong> may assign an overall class. <strong>Object detection</strong> can return food locations and labels. A digital food logger may add an editing interface and store corrected entries. These three outputs should not be described as equivalent simply because all involve AI.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup></p>

  <h2>2. What is Hugging Face?</h2>
  <p><a href="https://huggingface.co/" target="_blank" rel="noopener noreferrer">Hugging Face</a> provides a public ecosystem for discovering and sharing machine-learning models, datasets, documentation and applications. Its <a href="https://huggingface.co/tasks" target="_blank" rel="noopener noreferrer">task catalogue</a> can be used to explore a problem type; its model and dataset pages reveal available artefacts; and <a href="https://huggingface.co/spaces" target="_blank" rel="noopener noreferrer">Spaces</a> host interactive demonstrations. These resources are useful to students even without writing code or training a model.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup><sup><a href="#ref5">5</a></sup></p>

  <h3>2.1 An effective order for exploring the Hub</h3>
  <ol>
    <li><strong>Define the question:</strong> for example, identify one visible food item or locate multiple food items.</li>
    <li><strong>Select the task:</strong> image classification and object detection are different categories.</li>
    <li><strong>Inspect a candidate model:</strong> check its inputs, possible labels, model card and evaluation description.</li>
    <li><strong>Inspect its data:</strong> look for documented data sources, cuisine coverage and known weaknesses.</li>
    <li><strong>Optionally explore a Space:</strong> use non-sensitive material and check what happens to uploaded data.</li>
    <li><strong>Decide what additional evaluation is needed:</strong> a useful model should be tested against reference labels or measurements relevant to the planned scientific task.</li>
  </ol>

  <figure class="science-figure" data-id="FIG-2" data-clean-src="${figure2Img}">
    <img src="${figure2Img}" alt="A defined food-science task branches to Hugging Face model, dataset and Space resources. Their documentation is assessed before suitability and independent validation are considered." />
    <figcaption>Figure 2: Exploring models, datasets and demonstrations on Hugging Face. Model cards, dataset cards and Spaces provide different forms of information. A demonstration can support exploratory testing, but is not a validation study.</figcaption>
  </figure>

  <h3>2.2 Reading documentation critically</h3>
  <p>A <strong>model card</strong> may list a task label, base model, training information, evaluation metrics and a license. A <strong>dataset card</strong> may describe sources, collection methods, data splits, labels, bias, limitations and permissions. Hugging Face provides guidance on what these cards should contain, but does not guarantee that every public repository includes all recommended information. Treat <em>missing documentation</em> as an uncertainty, not as evidence that there are no limitations.<sup><a href="#ref3">3</a></sup><sup><a href="#ref4">4</a></sup></p>
  <p>Access conditions also differ. Some repositories contain downloadable weights or datasets; others are restricted, gated or licensed differently. A permissive license attached to one model does not automatically grant permission to republish every image used in its training dataset. For coursework, review both the model's license and the data's original rights or usage conditions.</p>
  <p><strong>What Hugging Face is not:</strong> it is not a certification authority stating that a model is accurate for Indian meals, a regulator approving clinical nutrition use, or a guarantee that every demonstration will remain online.</p>

  <h2>3. Which AI task categories matter in food science?</h2>
  <p>The Hugging Face task catalogue spans natural language processing, computer vision, audio, tabular learning and multimodal tasks. A nutrition or food-quality research question may involve several of these categories, but the correct choice depends on <strong>the target output</strong>, not on what appears most technologically advanced.<sup><a href="#ref1">1</a></sup></p>

  <table class="science-table" data-id="rk009-table-01-task-map">
    <caption>Table 1: Selecting AI tasks by food-science research question, input and defensible output.</caption>
    <thead><tr><th scope="col">Scientific question</th><th scope="col">Input and task</th><th scope="col">Possible output</th><th scope="col">What it does not prove</th></tr></thead>
    <tbody>
      <tr><td>Which dish is shown?</td><td>Food image; image classification</td><td>Predicted food class</td><td>Actual portion mass or nutrients</td></tr>
      <tr><td>Where are separate foods in a meal?</td><td>Image; object detection</td><td>Labels and bounding boxes</td><td>Ingredient weights</td></tr>
      <tr><td>Which pixels belong to each food?</td><td>Image; segmentation</td><td>Food-region masks</td><td>Three-dimensional volume or mass</td></tr>
      <tr><td>What moisture content is expected?</td><td>Appropriate sensor features; regression</td><td>Numerical estimate with units</td><td>Agreement with a reference laboratory method without validation</td></tr>
      <tr><td>Which quality category fits?</td><td>Tabular measurements; classification</td><td>Predefined quality class</td><td>That the chosen class definition is scientifically adequate</td></tr>
      <tr><td>What does a spoken dietary recall say?</td><td>Audio; automatic speech recognition</td><td>Transcript</td><td>That recalled food quantities are accurate</td></tr>
      <tr><td>What type of feedback appears in a review?</td><td>Written review; text classification</td><td>Assigned review category</td><td>That a review reflects an objectively measured product property</td></tr>
      <tr><td>How might an image be described?</td><td>Image and language model; image-to-text</td><td>Textual description</td><td>That all details are present or correct</td></tr>
    </tbody>
  </table>

  <h3>3.1 Image tasks versus tabular tasks</h3>
  <p><strong>Computer vision</strong> processes images or video, for example to classify food photographs or locate items on a plate. <strong>Tabular learning</strong> processes structured features such as temperature, moisture, pH or spectroscopic measurements. Classification produces categories, whereas regression estimates quantities. For moisture regression, a useful output would require both a defined reference measurement method and an appropriate unit, such as percentage moisture under a specified basis. The illustrated tasks do not establish that a trained, validated model currently exists for the classroom example.</p>
  <h3>3.2 Language and audio tasks</h3>
  <p>Speech recognition may transcribe a spoken 24-hour recall. Text classification could categorize comments about taste, packaging or affordability. A language model might summarize a paper or describe an image. These operations can reduce manual effort, but they inherit input errors and introduce their own: a correct transcript does not establish that the person remembered everything eaten; a fluent description of a photograph may misidentify ingredients.</p>
  <p><strong>Practical rule:</strong> first decide whether the goal is <em>identification, localization, quantity estimation, transcription, categorization</em> or <em>description</em>. Then inspect models designed for the relevant task.</p>

  <h2>4. Computer vision: three questions about the same meal</h2>
  <p>Suppose we photograph a thali with rice, dal, sabzi and curd. Three standard computer-vision tasks can process the same pixels but return fundamentally different outputs.</p>
  <h3>4.1 Image classification: one overall category</h3>
  <p>A classifier assigns one or more categories according to its training labels. A single-label classifier might return <em>Indian meal</em> if that class exists in its label vocabulary. If the dataset contains only classes for individual prepared dishes, forcing it to label a mixed thali may be scientifically inappropriate. A confidence score indicates the model's relative numerical preference among its available labels; it is not automatically a calibrated probability that the answer is correct.</p>
  <h3>4.2 Object detection: locations and labels</h3>
  <p>Detection systems may return bounding boxes around rice, dal, sabzi and curd. A box indicates an approximate image location, not the precise quantity of food inside it. Dishes can overlap, appear partially hidden or share similar colors and textures. A model requires appropriately annotated detection examples, which are different from whole-image classification labels.</p>
  <h3>4.3 Image segmentation: pixel-level regions</h3>
  <p>Segmentation separates selected pixels or regions. Depending on the task and training labels, it may segment all food, different food classes or individual instances. A food-region mask can support later measurement or data processing, but <strong>mask area is not portion mass</strong>. An overhead view cannot uniquely reveal depth, food density or ingredients hidden under the surface.</p>

  <figure class="science-figure" data-id="FIG-3" data-clean-src="${figure3Img}">
    <img src="${figure3Img}" alt="The same illustrated Indian thali is shown with a whole-image category, bounding boxes for rice, dal, sabzi and curd, and differently colored pixel-region masks for the four foods." />
    <figcaption>Figure 3: Three computer-vision tasks applied to one meal. Image classification assigns an overall label, object detection locates labeled objects, and segmentation delineates pixel-level regions. None independently establishes portion mass or nutrient composition.</figcaption>
  </figure>
  <p>Figure 3 is a <strong>conceptual illustration</strong>: the example category, boxes and colored masks are explanatory annotations, not observed outputs from a tested AI model. The distinction is important when reading research papers and evaluating commercial demonstrations.<sup><a href="#ref13">13</a></sup></p>

  <h2>5. Case study: FoodAI and smart food logging</h2>
  <h3>5.1 The practical problem</h3>
  <p>Manually entering every food into a dietary record is time-consuming. People may not know the standardized name for a prepared dish, and cuisines contain numerous visually similar foods. This motivated researchers to develop systems that use food photographs as a more convenient starting point for recognizing and recording food.</p>
  <h3>5.2 What the 2019 FoodAI study actually demonstrated</h3>
  <p><strong>FoodAI</strong>, described by Sahoo and colleagues at the 2019 ACM SIGKDD conference, used deep learning for food-image recognition with particular attention to foods commonly consumed in Singapore. The authors reported a historical training corpus of <strong>400,000 food images across 756 food classes</strong>. They described an API service integrated into the food-logging context of Singapore's Healthy 365 application at the time of publication.<sup><a href="#ref8">8</a></sup></p>
  <p>These are <strong>facts about the published 2019 system</strong>, not assertions that the same dataset, recognition coverage or institutional integration remain unchanged in 2026. Likewise, systems or consumer applications sharing the name <em>FoodAI</em> should not automatically be assumed to be the same research platform.<sup><a href="#ref9">9</a></sup><sup><a href="#ref9">9</a></sup></p>
  <h3>5.3 What the model produces, and where people still matter</h3>
  <p>A photograph enters a trained recognition system; its visual features are processed to produce candidate food labels. A broader logging workflow may present those candidates for correction before storing an entry. Human verification is a sensible design principle because the selected label could be wrong; the drawing below is not an exact reconstruction of the FoodAI app interface or proof that every deployed version implements identical steps.</p>

  <figure class="science-figure" data-id="FIG-4" data-clean-src="${figure4Img}">
    <img src="${figure4Img}" alt="Five conceptual steps depict a Singapore-style food photograph, trained visual recognition model, candidate food category, human label check and food-log entry." />
    <figcaption>Figure 4: Conceptual workflow illustrating the published FoodAI research. Sahoo and colleagues described deep-learning food recognition to support digital logging, with emphasis on Singaporean foods. The illustrated human-check step emphasizes verification; food identity does not determine portion weight, nutrient intake or clinical benefit.</figcaption>
  </figure>
  <h3>5.4 What is and is not established</h3>
  <p>The study supports the existence of a substantial research and deployment effort in <strong>food-image classification</strong>. It does not show that any photograph alone can reliably measure food mass, hidden ingredients, total caloric intake or long-term health outcomes. For those claims, separate measurements and validations would be required. A food-recognition system should therefore be treated as one component of dietary assessment, not as a substitute for the entire measurement process.<sup><a href="#ref8">8</a></sup><sup><a href="#ref13">13</a></sup></p>

  <h2>6. Food datasets and the problem of cuisine transfer</h2>
  <p>Two image classifiers can have the same broad architecture and behave differently because they learned from different examples. A dataset's foods, photographic conditions, annotation rules and permitted uses matter at least as much as the name of the algorithm.</p>
  <h3>6.1 Food-101: useful for classification, not nutritional calculation</h3>
  <p><strong>Food-101</strong>, developed at ETH Zurich, contains <strong>101 food categories and 101,000 images</strong>, comprising 750 training images and 250 manually reviewed test images for each category. Its training images include known annotation noise. It is valuable for researching recognition of specified food classes, but it does not provide measured weights, full recipes or nutrient composition for each photographed portion. The dataset card also notes third-party rights associated with original photographs.<sup><a href="#ref7">7</a></sup></p>
  <h3>6.2 FoodLens: an Indian-food recognition research problem</h3>
  <p>Google Research's <strong>FoodLens</strong> work addressed fine-grained and multi-label recognition in Indian food photographs. The research overview reports an annotated dataset of approximately <strong>30,000 images</strong> covering more than <strong>140 Indian dishes</strong>. Multiple dishes within one image and visually similar recipes make the task different from assigning a single global label to a clean benchmark photograph. These published dataset figures are not a claim that a particular public model will accurately identify any student's homemade meal.<sup><a href="#ref10">10</a></sup></p>
  <h3>6.3 Nutrition5k: moving from labels toward measured quantities</h3>
  <p>The <strong>Nutrition5k</strong> research dataset contains about <strong>5,000 cafeteria dishes</strong> with images, additional depth/video information and nutritional annotations informed by ingredient weights. This is more directly relevant to estimating quantities and nutrients than a dataset containing only dish labels. However, its controlled collection conditions and sampled meal types do not make its results automatically transferable to arbitrary smartphone photographs, home recipes or Indian thalis.<sup><a href="#ref11">11</a></sup><sup><a href="#ref12">12</a></sup></p>

  <table class="science-table" data-id="rk009-table-02-data-evidence">
    <caption>Table 2: How three research datasets differ in the questions they can support.</caption>
    <thead><tr><th scope="col">Research resource</th><th scope="col">Reported data and annotation focus</th><th scope="col">Best-fit research question</th><th scope="col">Important limitation</th></tr></thead>
    <tbody>
      <tr><td>Food-101</td><td>101 dish labels; 101,000 images</td><td>Classify images among included dish categories</td><td>No measured portion mass or nutrients; regional cuisine coverage is limited by its labels</td></tr>
      <tr><td>FoodLens</td><td>Approximately 30,000 annotated Indian-food images; more than 140 dishes; fine-grained and multi-label focus</td><td>Recognize Indian dishes, potentially several in one photograph</td><td>Recognition research is not a validated mass or dietary-intake measurement</td></tr>
      <tr><td>Nutrition5k</td><td>About 5,000 plates with images and detailed ingredient/nutrient annotations; depth data for relevant acquisitions</td><td>Study nutrition or portion estimation with measured reference information</td><td>Controlled capture and food distribution restrict generalization</td></tr>
    </tbody>
  </table>

  <p><strong>Scientific interpretation:</strong> a food model should not be evaluated only on its creators' familiar images. For an Indian dietary-assessment project, researchers would need a representative set of Indian meals with independently established reference labels; if estimating quantities, they would also need suitable mass or volume measurements. Training images, near-duplicate photographs and the evaluation set should be separated appropriately to prevent misleadingly optimistic results.</p>

  <h2>7. Why recognition does not measure portion mass</h2>
  <p>Suppose a model correctly identifies <em>dal</em> and outlines its visible surface. What remains unknown? The bowl may be shallow or deep, the food may have different consistency or density, the recipe may contain varying quantities of oil and ingredients, and some food may be hidden. Correct classification therefore cannot by itself establish edible mass or nutritional intake.</p>
  <h3>7.1 Five different quantities and outputs</h3>
  <ol>
    <li><strong>Food identity:</strong> a label such as <em>dal</em>.</li>
    <li><strong>Visible region:</strong> a bounding box or segmentation mask, often measured in image pixels.</li>
    <li><strong>Physical dimensions or volume:</strong> may need known reference geometry, a calibrated camera, depth, multiple views or other information.</li>
    <li><strong>Edible mass:</strong> requires direct weighing or an appropriately validated conversion from volume with assumptions about food density.</li>
    <li><strong>Nutrient intake:</strong> additionally needs accurate food-composition matching, preparation details and the amount actually consumed.</li>
  </ol>
  <p>Depth-estimation software might contribute useful spatial information, but it is not a universal food-scale substitute. The dimensional relation <strong>mass = density × volume</strong> also explains why a volume estimate does not uniquely specify mass when density is unknown. Further uncertainty arises from mixed dishes and ingredient substitutions.</p>

  <figure class="science-figure" data-id="FIG-5" data-clean-src="${figure5Img}">
    <img src="${figure5Img}" alt="An image of dal is labeled and outlined; separate panels identify missing information such as mass, bowl depth, ingredients, oil and density, and distinguish additional measurement from validation using a weighed reference." />
    <figcaption>Figure 5: Why food recognition does not establish portion mass. A food label and image mask do not uniquely determine physical mass. Calibrated geometry, depth, known dimensions, recipe information or direct measurements may be needed, and estimated quantities require evaluation against suitable reference measurements.</figcaption>
  </figure>

  <h3>7.2 Validation must match the intended claim</h3>
  <p>If the model claims to <strong>recognize foods</strong>, compare predictions against reference food labels and report mistakes across food types. If it claims to <strong>estimate portion mass</strong>, compare estimated grams against weighed edible portions and report error in appropriate units. If it claims to <strong>estimate nutrients</strong>, compare its outputs against well-documented reference calculations or laboratory-supported measurements, accounting for errors in ingredients and preparation. These are separate evaluation questions and should not share an undifferentiated accuracy claim.<sup><a href="#ref13">13</a></sup><sup><a href="#ref14">14</a></sup></p>
  <p>Official food-composition resources such as the <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">USDA FoodData Central</a> and the <em>Indian Food Composition Tables</em> provide information for nutritional analysis, but a nutrient database is not itself proof that the food in a particular image was correctly identified, weighed or matched to the correct preparation record.<sup><a href="#ref15">15</a></sup><sup><a href="#ref16">16</a></sup></p>

  <h2>8. How to select and evaluate an AI model responsibly</h2>
  <p>Choosing an AI model is a research-methodology decision. Students should evaluate the <strong>intended task</strong>, the <strong>evidence of performance</strong> and the <strong>practical conditions</strong> in which the system would be used.</p>
  <h3>8.1 Six checks</h3>
  <ol>
    <li><strong>Task match:</strong> Does the output correspond to the defined question? Do not use a food classifier as a portion-weight instrument.</li>
    <li><strong>Training-data relevance:</strong> Are the target cuisine, mixed dishes, populations and image conditions adequately represented? Review label definitions and known gaps.</li>
    <li><strong>Evaluation quality:</strong> Was performance tested with suitable held-out data? Is there an independent test involving the intended foods, conditions and users?</li>
    <li><strong>Known limitations:</strong> What happens with poor lighting, hidden ingredients, partial plates, visually similar dishes or unfamiliar recipes? Are uncertainty and incorrect predictions reported?</li>
    <li><strong>License and privacy:</strong> Is the planned use permitted by model and dataset conditions? Could uploading meal photographs reveal faces, locations, health information or other personal details?</li>
    <li><strong>Human verification:</strong> How will erroneous labels or quantities be corrected? What reference measurements and escalation steps are available?</li>
  </ol>

  <figure class="science-figure" data-id="FIG-6" data-clean-src="${figure6Img}">
    <img src="${figure6Img}" alt="Six numbered checklist cards ask about task match, training-data representation, independent evaluation, known limitations, licensing and privacy, and human verification." />
    <figcaption>Figure 6: Six checks before selecting a model for food-science applications. Suitability requires a relevant task and training context, appropriate independent evaluation, documented limitations, permitted use and meaningful human verification. A high reported model score alone does not establish reliability for a new scientific application.</figcaption>
  </figure>

  <h3>8.2 A reported model score is not a universal guarantee</h3>
  <p>Consider the publicly accessible <a href="https://huggingface.co/nateraw/food" target="_blank" rel="noopener noreferrer">nateraw/food</a> model page. Its card describes a fine-tuned Vision Transformer food classifier and reports <strong>accuracy 0.8913</strong> on its evaluation set. Yet the card's sections for intended uses and limitations, as well as training and evaluation data, contain the phrase <em>More information needed</em>. The stated number describes a reported result under that evaluation context; it does not establish 89.13% accuracy on Indian thalis, different food photographs or portion estimation.<sup><a href="#ref6">6</a></sup></p>
  <p>Accuracy can also hide where the errors occur. When some food classes are less common or particularly difficult, students should ask for class-specific performance, confusion between similar foods and the consequences of misidentifying a food. A score from testing on an independent dataset or cuisine may be more informative than a high score from the original benchmark alone.</p>
  <p>Even when a human reviews the output, that review does not replace scientific evaluation across a relevant sample. Error analysis and documentation should be reproducible, including the model name, version or revision, input conditions, label definitions and evaluation protocol.</p>

  <h2>9. Practical classroom activity: audit a real Hugging Face model</h2>
  <p><strong>Research question:</strong> Could a food-classification model be used to identify the foods in a photograph of an Indian thali containing rice, dal, mixed vegetable sabzi and curd?</p>
  <p>This exercise is deliberately designed as a <strong>documentation audit</strong>, not a claim that we executed a model or measured its performance. It requires a browser; no coding or large dataset download is necessary.</p>
  <ol>
    <li>Open <a href="https://huggingface.co/tasks" target="_blank" rel="noopener noreferrer">Hugging Face Tasks</a>. Find <strong>Image Classification</strong> and compare its output with <strong>Object Detection</strong> and <strong>Image Segmentation</strong>. Which task would answer each version of the thali question?</li>
    <li>Open the <a href="https://huggingface.co/nateraw/food" target="_blank" rel="noopener noreferrer">nateraw/food model card</a>. Record the task, base model, reported evaluation number, license, intended-use information and missing documentation.</li>
    <li>Inspect the <a href="https://huggingface.co/datasets/ethz/food101" target="_blank" rel="noopener noreferrer">Food-101 dataset card</a>. Read the available label vocabulary, split information and known limitations. Ask whether this dataset supplies a label for the <em>entire thali</em> or separately annotated labels for <em>each item</em>.</li>
    <li>Compare with <a href="https://research.google/pubs/foodlens-fine-grained-and-multi-label-classification-ofindian-food-images/" target="_blank" rel="noopener noreferrer">FoodLens</a>. Why might Indian-food image collections be relevant when assessing transfer from an internationally used benchmark?</li>
    <li>State what evidence is missing. Propose independent test photographs with reference food labels from the target setting and report possible failure modes. If grams or nutrients are requested, identify the extra measurements that would be needed.</li>
  </ol>
  <p><strong>Expected student conclusion:</strong> the available model-card information is insufficient to claim validated recognition of all foods in a mixed Indian meal, and it is not evidence of reliable portion or nutrient estimation. Such a claim would require the appropriate task, labels and independent evaluation.</p>
  <p><strong>Privacy note:</strong> students do not need to upload personal photographs or health records to complete this exercise. Optional online demonstrations should be treated as third-party services whose processing, retention and permitted use need checking before uploading images.</p>

  <h2>10. Conclusion: the research question comes first</h2>
  <p>AI models can support valuable food-science tasks, including recognition of food images, analysis of structured laboratory data, review-text classification and transcription of dietary recalls. Hugging Face makes different types of models and their documentation discoverable, while research projects such as FoodAI and FoodLens show how the choice of training examples and intended cuisine affects practical applications. Nutrition5k demonstrates why studying physical quantities requires richer reference information than food labels alone.</p>
  <p><strong>Takeaway:</strong> a model output is not automatically a measurement, a measurement is not automatically a nutrient estimate, and a promising demonstration is not proof of reliability in a new population or setting. Select the task, understand the data, inspect the evidence and test the claim.</p>

  <h2>Questions for revision</h2>
  <h3>Short-answer questions</h3>
  <ol>
    <li>Define a task, trained model, dataset, model card and Space using one food-science example.</li>
    <li>How do classification, object detection and segmentation differ when applied to a mixed meal?</li>
    <li>Why does a food-label prediction not determine the portion's mass?</li>
    <li>What is the role of FoodAI in the published 2019 research, and which stronger claims would require separate evidence?</li>
    <li>Give two reasons why a food classifier trained on a benchmark might perform differently on Indian home-cooked meals.</li>
    <li>What information should be checked before uploading a dietary photograph to a public online demo?</li>
  </ol>
  <h3>Evidence-interpretation questions</h3>
  <ol>
    <li>A model card reports strong evaluation accuracy but omits intended uses and limitations. What can the reported result justify, and what remains unknown?</li>
    <li>A researcher reports accurate food segmentation without reference food weights. Can the result support claims of accurate nutrient intake? Explain.</li>
    <li>Two datasets contain food photographs, but only one includes ingredient masses and depth information. Which is better suited to portion-estimation research and why?</li>
    <li>A demonstration recognizes a student-selected meal once. What validation design would be needed before claiming dependable identification across a university canteen?</li>
  </ol>

  <h2>References and further reading</h2>
  <ol>
    <li id="ref1">Hugging Face. <em>Tasks</em>: official machine-learning task catalogue. <a href="https://huggingface.co/tasks" target="_blank" rel="noopener noreferrer">Official task documentation</a>.</li>
    <li id="ref2">Hugging Face. <em>Hub documentation</em>. <a href="https://huggingface.co/docs/hub/index" target="_blank" rel="noopener noreferrer">Models, datasets and Spaces</a>.</li>
    <li id="ref3">Hugging Face. <em>Model Cards</em>. <a href="https://huggingface.co/docs/hub/model-cards" target="_blank" rel="noopener noreferrer">Official documentation</a>.</li>
    <li id="ref4">Hugging Face. <em>Dataset Cards</em>. <a href="https://huggingface.co/docs/hub/datasets-cards" target="_blank" rel="noopener noreferrer">Official documentation</a>.</li>
    <li id="ref5">Hugging Face. <em>Spaces Overview</em>. <a href="https://huggingface.co/docs/hub/spaces-overview" target="_blank" rel="noopener noreferrer">Official documentation</a>.</li>
    <li id="ref6">nateraw. <em>food</em> (Food-101 Vision Transformer classifier). Hugging Face model card. <a href="https://huggingface.co/nateraw/food" target="_blank" rel="noopener noreferrer">Model page and reported evaluation</a>.</li>
    <li id="ref7">ETH Zurich. <em>Food-101 dataset</em>. <a href="https://huggingface.co/datasets/ethz/food101" target="_blank" rel="noopener noreferrer">Dataset card</a>.</li>
    <li id="ref8">Sahoo D, Wang H, Ke S, et al. <em>FoodAI: Food Image Recognition via Deep Learning for Smart Food Logging</em>. ACM SIGKDD; 2019. <a href="https://www.kdd.org/kdd2019/accepted-papers/view/foodai-food-image-recognition-via-deep-learning-for-smart-food-logging" target="_blank" rel="noopener noreferrer">Original research description</a>.</li>
    <li id="ref9">Singapore Management University research service. <em>FoodAI</em>. <a href="https://developer.foodai.org/" target="_blank" rel="noopener noreferrer">Research service website</a>.</li>
    <li id="ref10">Google Research. <em>FoodLens: Fine-grained and multi-label classification of Indian food images</em>. <a href="https://research.google/pubs/foodlens-fine-grained-and-multi-label-classification-ofindian-food-images/" target="_blank" rel="noopener noreferrer">Research publication overview</a>.</li>
    <li id="ref11">Thames Q, Karpur A, Norris W, et al. <em>Nutrition5k: Towards Automatic Nutritional Understanding of Generic Food</em>. CVPR; 2021. <a href="https://openaccess.thecvf.com/content/CVPR2021/html/Thames_Nutrition5k_Towards_Automatic_Nutritional_Understanding_of_Generic_Food_CVPR_2021_paper.html" target="_blank" rel="noopener noreferrer">Original research paper</a>.</li>
    <li id="ref12">Google Research Datasets. <em>Nutrition5k dataset documentation</em>. <a href="https://github.com/google-research-datasets/Nutrition5k/blob/main/README.md" target="_blank" rel="noopener noreferrer">Official dataset README</a>.</li>
    <li id="ref13">Advancements in Using AI for Dietary Assessment Based on Food Images: Scoping Review. <em>J Med Internet Res</em>. 2024;26:e51432. <a href="https://doi.org/10.2196/51432" target="_blank" rel="noopener noreferrer">Peer-reviewed review</a>.</li>
    <li id="ref14">AI-based digital image dietary assessment methods compared to humans and ground truth: a systematic review. <a href="https://pubmed.ncbi.nlm.nih.gov/38060823/" target="_blank" rel="noopener noreferrer">PubMed record</a>.</li>
    <li id="ref15">ICMR–National Institute of Nutrition. <em>Indian Food Composition Tables</em>. 2017. <a href="https://www.fao.org/food-composition/tables-and-databases/detail/(country--date)-title-9/en" target="_blank" rel="noopener noreferrer">FAO/INFOODS institutional listing</a>.</li>
    <li id="ref16">US Department of Agriculture. <em>FoodData Central</em>. <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">Government food-composition database</a>.</li>
  </ol>
</article>
  `,
};

export default article;
