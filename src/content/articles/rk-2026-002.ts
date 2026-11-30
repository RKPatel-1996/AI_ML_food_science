import { Article } from "../../lib/types";

import aiMapImg from "./article_images/rk-2026-002_fig01_ai_map.svg";
import foodTasksImg from "./article_images/rk-2026-002_fig02_food_tasks.svg";

const article: Article = {
  id: "RK-2026-002",
  title: "What Is Artificial Intelligence? A Food Science Introduction",
  date: "2026-11-30",
  tags: ["#ArtificialIntelligence", "#MachineLearning", "#FoodScience", "#AIForNutrition"],
  type: "report",
  template: "standard",
  readTime: "15 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `A clear introduction to artificial intelligence: what AI systems do, which kinds people use, where they help, and why data quality, subject expertise and independent checking matter in food science and health.`,
  content: `
<article>
  <p>Artificial intelligence (AI) is already present in search tools, phone cameras, translation, recommendation systems and chat assistants. These tools can do useful work, but the word <em>AI</em> does not tell us what a tool knows or whether it is suitable for a food or health question. The first step is to ask: <strong>What information goes in, what does the system produce, and how was that result checked?</strong></p>

  <h2>1. What is AI?</h2>
  <p><strong>AI is a broad name for machine-based systems that use inputs to produce outputs such as predictions, recommendations, decisions or new content.</strong> A person or organization gives the system a task. The system then applies rules, a learned model or both to the information it receives. The OECD uses this output-based description because AI includes many different technologies rather than one kind of computer program.<sup><a href="#ref1">1</a></sup></p>
  <p>For example, a food-image system may receive a photograph and return the label “rice.” A chat assistant may receive a question and write a paragraph about rice. Both may use AI, but their outputs answer different questions. Neither output, by itself, measures how many grams of rice were eaten.</p>
  <p><strong>Machine learning (ML)</strong> is a major way to build AI. Instead of writing every possible instruction by hand, developers use examples so that a model can learn patterns useful for a task. NIST defines ML as computer systems that adapt and learn from data with the aim of improving accuracy.<sup><a href="#ref2">2</a></sup> A model trained to recognize food images might learn from many pictures paired with food names. After training, it can estimate a name for a new picture.</p>
  <p><strong>Generative AI</strong> produces new content, such as text, images or audio. A conversational assistant is an application of generative AI: it generates a response to a prompt. The World Health Organization (WHO) describes these systems as trained on data to generate content, while also stressing that fluent output can be inaccurate.<sup><a href="#ref3">3</a></sup> <strong>A natural-sounding answer is not the same as a verified fact.</strong></p>

  <figure class="science-figure" data-id="FIG-1" data-clean-src="${aiMapImg}">
    <img src="${aiMapImg}" alt="Map of artificial intelligence showing rule-based and machine-learning approaches, with predictive and generative models under machine learning." />
    <figcaption>Figure 1: AI is the broad field. Rules and learned models are different ways to build systems; predictive and generative models have different outputs. Diagram based on the OECD's AI-system description, NIST's ML definition and WHO's generative-AI description.<sup><a href="#ref1">1</a></sup><sup><a href="#ref2">2</a></sup><sup><a href="#ref3">3</a></sup></figcaption>
  </figure>

  <p><strong>Big data</strong> means large, varied or rapidly collected collections of records. Such data can help train some models, but a large dataset is not itself AI. Likewise, a food-composition database or a calculator can be valuable without using ML. The important question is which method fits the job.</p>

  <h2>2. Which kinds of AI do people commonly use?</h2>
  <p>Many people now encounter generative chat tools directly, while other AI works quietly inside apps and services. The 2026 Stanford AI Index reports rapid adoption of generative AI in consumer and organizational settings.<sup><a href="#ref4">4</a></sup> The examples below group systems by the <em>job they do</em>; one product may combine several jobs.</p>

  <table class="science-table" data-id="rk002-table-01-common-uses">
    <caption>Table 1: Common AI jobs and the kind of answer each gives.</caption>
    <thead><tr><th scope="col">AI job</th><th scope="col">Everyday example</th><th scope="col">Food-science example</th><th scope="col">Typical output</th></tr></thead>
    <tbody>
      <tr><td><strong>Recognize or classify</strong></td><td>Sorting photographs by subject</td><td>Suggesting a food name from a meal image</td><td>A label, often with uncertainty</td></tr>
      <tr><td><strong>Predict a number</strong></td><td>Forecasting demand</td><td>Estimating a measured food property from relevant inputs</td><td>A numerical estimate</td></tr>
      <tr><td><strong>Recommend or rank</strong></td><td>Ordering search results or suggested videos</td><td>Ranking recipes that match stated preferences</td><td>A list of options</td></tr>
      <tr><td><strong>Generate content</strong></td><td>Drafting text or answering a question in a chat assistant</td><td>Explaining a nutrition concept or drafting a recipe description</td><td>New text, images or other content</td></tr>
      <tr><td><strong>Recognize speech</strong></td><td>Turning spoken words into text</td><td>Transcribing a spoken meal record</td><td>A transcript that may need correction</td></tr>
    </tbody>
  </table>
  <p>These categories overlap. A single dietary app might recognize a food in an image, estimate an amount and then offer a suggestion. Each step needs its own input and its own way of checking errors. A chatbot that explains a recipe is not automatically an accurate food-image classifier or nutrient-analysis tool.<sup><a href="#ref1">1</a></sup><sup><a href="#ref7">7</a></sup></p>

  <h2>3. What are the advantages of AI?</h2>
  <p>AI can be useful when the task is clear and the result can be checked. Its advantages include:</p>
  <ul>
    <li><strong>Handling many records:</strong> a model can screen large numbers of images, documents or measurements and flag items for review.</li>
    <li><strong>Finding patterns:</strong> ML can compare several measured features at once when simple inspection is difficult.</li>
    <li><strong>Helping with repeated tasks:</strong> a defined system can apply the same procedure to each new item, such as suggesting a label for every food image.</li>
    <li><strong>Making information easier to work with:</strong> generative tools can draft, summarize, translate or explain text that a person then checks against the source.</li>
  </ul>
  <p>These are opportunities, not promises of accuracy in every setting. The value depends on the quality of the data, the chosen task and testing with the people and foods for which the system is intended. NIST recommends checking an AI system against realistic conditions of use and involving appropriate human oversight.<sup><a href="#ref7">7</a></sup> Reported productivity benefits have also been strongest in tasks whose outputs are easy to monitor.<sup><a href="#ref4">4</a></sup></p>

  <h2>4. One meal, several different tools</h2>
  <p>Consider a photograph of rice, dal and vegetables. A food-image model might suggest the visible food categories. The published FoodAI research system, developed with a focus on foods commonly eaten in Singapore, is an example of image-based food recognition.<sup><a href="#ref5">5</a></sup> But a food label does not reveal the recipe, the amount served or the amount actually consumed.</p>
  <p>A nutrient-analysis program needs suitable food-composition entries and portion quantities. USDA FoodData Central, for example, provides documented food and nutrient data from several sources; the values and their origins can be inspected.<sup><a href="#ref6">6</a></sup> Looking up a nutrient value and multiplying by a measured portion can be ordinary database work and arithmetic. <strong>Useful software is not necessarily AI.</strong></p>
  <p>A chat assistant can help list missing details—such as the type of dal, added oil and portion size—but it cannot see hidden ingredients or confirm a consumed weight from a short text description. Its answer should be treated as a starting point for checking, not as a measured nutrient result.<sup><a href="#ref8">8</a></sup></p>

  <figure class="science-figure" data-id="FIG-2" data-clean-src="${foodTasksImg}">
    <img src="${foodTasksImg}" alt="One meal description leading to four separate tasks: identify foods, measure portions, look up nutrient data and explain information, each requiring a different check." />
    <figcaption>Figure 2: One meal can lead to several questions. Food recognition is illustrated by the FoodAI research example; nutrient values require a documented composition source and quantities. Diagram based on the FoodAI paper and USDA FoodData Central documentation.<sup><a href="#ref5">5</a></sup><sup><a href="#ref6">6</a></sup></figcaption>
  </figure>

  <h2>5. What commonly goes wrong?</h2>
  <h3>Poor or false training data</h3>
  <p>A model learns from the examples supplied to it. Incorrect labels, unreliable measurements or deliberately manipulated training records can teach the wrong pattern. A model may then repeat errors across many new cases. NIST treats data quality, representativeness and suitability as central to AI evaluation.<sup><a href="#ref7">7</a></sup> In food science, labeling a dish incorrectly or leaving out recipe details can corrupt the answer the model is asked to learn.</p>

  <h3>Missing foods or populations</h3>
  <p>A model may perform well on familiar examples and poorly on foods, languages, phones or settings it has rarely seen. FoodAI's published training collection emphasized Singaporean foods.<sup><a href="#ref5">5</a></sup> Performance on a different cuisine, such as mixed Indian meals, therefore needs its own evaluation. <strong>A high score from one dataset does not guarantee accuracy everywhere.</strong><sup><a href="#ref7">7</a></sup></p>

  <h3>Too little subject expertise</h3>
  <p>Building a model requires more than computer skills. People who select data, write food labels, choose a target and judge errors need to understand what the food or health question means. A developer may produce a technically working system while missing edible portion, cooking method, allergy, clinical context or the difference between association and causation. WHO calls for health professionals, researchers and potential users to take part in designing and reviewing health AI.<sup><a href="#ref9">9</a></sup></p>

  <h3>The wrong tool for the question</h3>
  <p>An analytical model may classify an image or estimate a number. A help bot may write an explanation. A recommendation system may rank options. <strong>Success at one task is not evidence of success at another.</strong> For example, identifying “dal” in a picture does not measure protein intake, and a fluent explanation of diabetes does not validate an individual dietary plan. The task, input and intended use must be specified before choosing a tool.<sup><a href="#ref7">7</a></sup><sup><a href="#ref9">9</a></sup></p>

  <h3>Confident errors and made-up sources</h3>
  <p>Generative AI can produce a clear, convincing answer that is wrong. It may invent a citation or fill a gap with an unsupported number. NIST calls these confident false outputs <em>confabulations</em>, also known as hallucinations.<sup><a href="#ref8">8</a></sup> A nutrient value, health claim or reference should be checked against the original source before it is used.</p>

  <h3>Privacy and over-reliance</h3>
  <p>Meal logs, photographs and health records can reveal personal information. Their use requires appropriate handling and permission. People may also trust a polished AI answer too readily and overlook errors. WHO identifies privacy, bias and over-reliance among the risks of AI in health settings.<sup><a href="#ref9">9</a></sup></p>

  <h2>6. How can you judge an AI tool?</h2>
  <p>Before using an AI output in food or nutrition work, ask five questions:</p>
  <ol>
    <li><strong>What is its job?</strong> Is it recognizing, calculating, recommending or generating text?</li>
    <li><strong>What data does it use?</strong> Are the foods, labels, portions and populations relevant to the question?</li>
    <li><strong>How was it tested?</strong> Were its answers compared with trustworthy measurements or sources on new examples?</li>
    <li><strong>Who reviewed it?</strong> Were people with food-science or health expertise involved where the task requires it?</li>
    <li><strong>Can the answer be checked?</strong> Are the sources traceable, uncertainty visible and personal data handled appropriately?</li>
  </ol>

  <h2>7. Try it yourself: compare an AI answer with its task</h2>
  <p>Give a text-based AI assistant this prompt: <em>“A photograph shows a bowl of dal and rice. Tell me what you can identify, what you would need to calculate nutrients, and whether this photograph can show the person's diabetes risk.”</em> Use this invented example rather than a personal meal or health record.</p>
  <ol>
    <li>Separate the assistant's answer into <strong>visible observations</strong>, <strong>needed measurements</strong> and <strong>unsupported claims</strong>.</li>
    <li>Check whether it asks for portion sizes, recipe details and a suitable food-composition source.</li>
    <li>If it gives an exact nutrient number or disease-risk estimate, identify the missing information and explain why the number is not established.</li>
    <li>Decide which part of the task suits an image model, a nutrient database or a qualified health professional.</li>
  </ol>

  <h2>In brief</h2>
  <p>AI is a family of systems that use inputs to produce predictions, recommendations, decisions or content. Much of today's AI uses models learned from data, and generative assistants are a highly visible example. AI can help organize records, recognize patterns and support repeated work. Its output remains tied to the task, training data, measurements and expertise behind it. <strong>Choose the tool for the question, then check the answer against evidence.</strong></p>

  <h2>References</h2>
  <ol>
    <li id="ref1"><a href="https://oecd.ai/en/ai-publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system" target="_blank" rel="noopener noreferrer">OECD. Explanatory memorandum on the updated OECD definition of an AI system (2024).</a></li>
    <li id="ref2"><a href="https://csrc.nist.gov/glossary/term/machine_learning" target="_blank" rel="noopener noreferrer">NIST. Machine Learning glossary definition.</a></li>
    <li id="ref3"><a href="https://www.who.int/publications/b/70584" target="_blank" rel="noopener noreferrer">World Health Organization. Ethics and governance of artificial intelligence for health: large multi-modal models (2024).</a></li>
    <li id="ref4"><a href="https://hai.stanford.edu/ai-index/2026-ai-index-report/economy" target="_blank" rel="noopener noreferrer">Stanford Institute for Human-Centered AI. 2026 AI Index Report: Economy chapter.</a></li>
    <li id="ref5"><a href="https://doi.org/10.1145/3292500.3330734" target="_blank" rel="noopener noreferrer">Sahoo D et al. FoodAI: Food Image Recognition via Deep Learning for Smart Food Logging. ACM SIGKDD (2019).</a></li>
    <li id="ref6"><a href="https://fdc.nal.usda.gov/data-documentation/" target="_blank" rel="noopener noreferrer">USDA. FoodData Central: data type documentation.</a></li>
    <li id="ref7"><a href="https://airc.nist.gov/airmf-resources/airmf/5-sec-core/" target="_blank" rel="noopener noreferrer">NIST. AI Risk Management Framework: Core.</a></li>
    <li id="ref8"><a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" target="_blank" rel="noopener noreferrer">NIST. Artificial Intelligence Risk Management Framework: Generative AI Profile (2024).</a></li>
    <li id="ref9"><a href="https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models" target="_blank" rel="noopener noreferrer">World Health Organization. WHO releases AI ethics and governance guidance for large multi-modal models (2024).</a></li>
  </ol>
</article>
  `,
};

export default article;
