import { Article } from "../../lib/types";
import figure1Img from "./article_images/rk-2026-010_fig01_model_to_application.png";
import figure2Img from "./article_images/rk-2026-010_fig02_chatbot_vs_agent.png";
import figure3Img from "./article_images/rk-2026-010_fig03_plugins_extend_capabilities.png";
import figure4Img from "./article_images/rk-2026-010_fig04_failure_types.png";
import figure5Img from "./article_images/rk-2026-010_fig05_documented_failures.png";
import figure6Img from "./article_images/rk-2026-010_fig06_verified_research_workflow.png";

const article: Article = {
  id: "RK-2026-010",
  title: "Chatbots, AI Agents and Plugins: Practical AI Tools for Food and Nutrition Science",
  date: "2026-12-02",
  tags: ["#ChatGPT", "#AIAgents", "#AIPlugins", "#ScientificIntegrity", "#NutritionResearch"],
  type: "report",
  template: "standard",
  readTime: "33 min",
  author: {
    name: "RK Patel",
    role: "Microbiologist",
    avatar: "https://github.com/RKPatel-1996.png",
    affiliation: "Gujarat University",
  },
  excerpt: `Chatbots, AI agents and connected tools can assist with scientific literature searches, data analysis and food-related tasks. This article explains their different capabilities and examines documented failures involving fabricated references, unsafe dietary advice, clinical harm and unauthorized software actions. A practical nutrition research workflow shows how to check sources, calculations and permissions before accepting AI-assisted work.`,
  content: `
<article>
  <p><strong>Why this article matters.</strong> A student asks a chatbot to find research on image-based dietary assessment. It returns convincing explanations and a bibliography. Another student asks an AI assistant to read a dietary spreadsheet, obtain food-composition records and calculate nutrient intake. A third asks an agent to update laboratory records. All three requests sound useful, but they involve different capabilities, evidence requirements and consequences if the system fails.</p>
  <p>This article develops the <strong>Practical AI Tools</strong> component of MSC-FNS-106, Unit II: Artificial Intelligence in Nutrition. Article 009 introduced model selection, Hugging Face and FoodAI; here the focus moves to ChatGPT, conversational assistance, AI agents and connections to scientific resources. The examples emphasize research and learning, not autonomous clinical dietary advice.</p>
  <p><strong>Central principle:</strong> an AI response is a proposed result. A retrieved reference, calculated value or completed action needs its own evidence before it can be trusted. More capable software can assist with more work, but may also create more consequential errors.</p>
  <h2>Learning objectives</h2>
  <ol>
    <li>Explain the difference between a model, a chatbot, a tool, an API, a plugin and an agent.</li>
    <li>Use ChatGPT for bounded academic tasks and specify the evidence required for an acceptable response.</li>
    <li>Identify useful literature, document, food-data and consumer-food integrations, and distinguish their stated capabilities from validated scientific performance.</li>
    <li>Explain how hallucination, context errors, computational mistakes, prompt injection and excessive agency can lead to different failures.</li>
    <li>Interpret documented research evaluations, clinical case reports and operational incidents without generalizing beyond their evidence.</li>
    <li>Design a simple, verifiable AI-assisted nutrition research workflow with explicit human responsibilities.</li>
  </ol>
  <h2 id="models-to-applications">1. From AI models to practical AI applications</h2>
  <p>Article 009 described how trained models can classify food images, process language and estimate numerical outcomes. A model is the computational component that maps inputs to outputs. An application provides an interface, supplies information to the model, and may invoke other software to help complete a task. The application and the model are therefore not interchangeable terms.</p>
  <p>For example, a food-image classifier may return a candidate food category. A food-logging application can present the candidate, ask the user to correct it and save the resulting record. A conversational application can explain the classification or help the user organize records. A tool-enabled workflow can additionally query a food database or run a calculation. Each added capability introduces a new dependency: the correct record must be retrieved, the calculation must be appropriate and the stored information must remain accurate.</p>
  <p>Do not infer that a system can perform every action that its interface can describe. Text stating that a file was modified is not evidence that a file was modified. Conversely, an authorized tool can change external data even if the resulting explanation is incomplete. A scientific workflow needs to distinguish generated statements from verifiable external events.</p>
  <figure class="science-figure" data-id="FIG-1" data-clean-src="${figure1Img}">
    <img src="${figure1Img}" alt="A central trained model connected to a conversational application, a tool-enabled assistant and an agent-assisted workflow, with distinct outputs and permissions." />
    <figcaption>Figure 1: A trained AI model can be used within different applications. A conversational interface can supply requests to a model, while tool-enabled and agent-assisted applications may retrieve information or coordinate permitted operations. External capabilities depend on actual configuration and authorization.</figcaption>
  </figure>
  <h2 id="chatbots">2. What is an AI chatbot?</h2>
  <p>A chatbot is software that communicates through conversation. Earlier chatbots could rely on fixed rules or scripted responses. Modern generative chatbots commonly use a large language model (LLM), a model trained to process and generate language. ChatGPT, Claude and Gemini are examples of conversational AI products; the precise models, tools and features they expose vary. A chatbot is not necessarily an LLM, and a model can be used without a chat interface.</p>
  <p>When an LLM generates text, it uses learned patterns and the context supplied to produce a sequence of tokens, which are units of text representation. This can support explanations, reorganization, summarization and reasoning-like tasks. The process does not, by itself, guarantee that every assertion corresponds to an actual observation, an existing publication or a correct calculation. OpenAI explicitly documents that ChatGPT can produce incorrect or misleading answers. Research also examines how incentives to guess rather than acknowledge uncertainty contribute to hallucinations.<sup><a href="#ref1">1</a></sup><sup><a href="#ref26">26</a></sup></p>
  <p>Conversation provides a convenient way to refine a task. A student can ask for a simpler explanation, supply a definition used in a course, or request a distinction between two methods. A useful distinction is between <strong>generation from the supplied context</strong> and <strong>retrieval from an external source</strong>. A model can generate a citation-shaped string without retrieving a paper. Access to a search tool changes the available information, but it does not guarantee that the source was correctly interpreted.</p>
  <h2 id="using-chatgpt">3. Using ChatGPT in food and nutrition science</h2>
  <p>AI assistance is most useful when a task has an identifiable input, a defined output and a manageable way to check the answer. For example, a student can supply a passage on dietary assessment and ask for a comparison of a 24-hour recall and a food-frequency questionnaire. The original passage remains the authority. If the assistant adds details that the passage does not contain, those claims should be marked as external information and checked separately.</p>
<table class="science-table" data-id="chatgpt-use">
  <caption>Table 1: Practical ChatGPT tasks and the evidence needed before using the result.</caption>
  <thead><tr><th scope="col">Task</th><th scope="col">Suitable use</th><th scope="col">What the student must verify</th></tr></thead>
  <tbody>
    <tr><td>Concept explanation</td><td>Explain how food classification differs from regression.</td><td>Definitions and examples agree with course references.</td></tr>
    <tr><td>Paper reading</td><td>Extract the population, intervention, comparator and outcome from a supplied paper.</td><td>Match every extracted item to the source; report missing details as missing.</td></tr>
    <tr><td>Questionnaire design</td><td>Draft candidate items for a dietary recall.</td><td>Question wording, measurement validity and ethical approval where required.</td></tr>
    <tr><td>Laboratory data</td><td>Summarize an anonymized teaching dataset or produce a graph.</td><td>Units, missing values, calculations, axes and statistical interpretation.</td></tr>
    <tr><td>Scientific writing</td><td>Improve clarity or organize an argument.</td><td>References, accuracy, originality and institutional disclosure requirements.</td></tr>
    <tr><td>Food calculations</td><td>Calculate a value from supplied composition and quantity records.</td><td>Correct food identity, edible quantity, units, formula and arithmetic.</td></tr>
  </tbody>
</table>
  <h3>3.1 Writing requests that make errors easier to detect</h3>
  <p>A request such as “Tell me whether AI improves nutrition” is too broad for a reliable research summary. It does not specify the population, outcome, type of AI or evidence required. A better request limits the work and asks for an explicit evidence boundary.</p>
  <pre><code>Use only the paper I supplied.
Extract the study population, prediction target, input data,
validation design and reported results.
For each item identify the relevant page, section or table.
If a detail is not reported, write "not reported".
Separate the authors' findings from your interpretation.
Do not invent references, measurements or patient data.</code></pre>
  <p>This is an example instruction, not a guarantee of compliance. Check the output against the paper. If the assistant cannot read the relevant page or table, do not accept an answer that guesses its contents.</p>
  <h3>3.2 When a calculation tool is more useful than generated arithmetic</h3>
  <p>ChatGPT can support code-backed data analysis when the relevant capability and files are available.<sup><a href="#ref6">6</a></sup> A calculation should use a transparent method, not rely on the fluency of a generated answer. Suppose a fictional teaching food-composition entry contains 8 g of protein per 100 g and the recorded edible portion is 120 g. The expected protein estimate is 120 divided by 100, multiplied by 8, or 9.6 g. These numbers are deliberately invented for arithmetic practice; they are not values for dal or any real food.</p>
  <p>If the tool reports 96 g, the student can detect a tenfold error. Even a correctly executed calculation would still be invalid if the composition entry described the wrong food, a raw rather than cooked preparation, or an incompatible unit. The arithmetic and the scientific suitability of its inputs require separate checks.</p>
  <h3>3.3 Summarizing scientific data and preparing graphs</h3>
  <p>Suppose a researcher has an anonymized dataset of dietary records and wants to describe the recorded intake before making any prediction. First define what one row represents, which variables are being summarized and which units they use. With an available analysis tool, an AI assistant can help prepare a calculation or graph: for example, count complete records, summarize recorded servings by day and plot those values against the recording date. The assistant's explanation is a draft; the reported numbers must come from the actual dataset and inspectable calculations.<sup><a href="#ref6">6</a></sup></p>
  <p>Before accepting the summary or graph, check the number of participants and records, missing or duplicate entries, units and calculation method against the source data. Reproduce a few results independently. Confirm that the graph type fits the question, its axes and labels describe the displayed values, and any grouping or time period is stated. Repeated days from one participant should not silently be treated as independent people. Keep the original data unchanged and distinguish a pattern shown in a graph from evidence that a diet caused an outcome.</p>
  <h2 id="agents">4. What is an AI agent?</h2>
  <p>An AI agent is a system that uses a model to help decide which steps to take toward an assigned goal, within instructions and a permitted set of capabilities. The term is used differently across frameworks; it is useful here to focus on what the system can actually do rather than whether a product calls itself an agent. Agent frameworks can combine a model, instructions, tools, structured outputs, state and controls on execution.<sup><a href="#ref2">2</a></sup><sup><a href="#ref3">3</a></sup></p>
  <p>Consider a student who needs an evidence table comparing food-image recognition and portion estimation. A tool-enabled agent might search a scientific source, examine the returned records, select promising papers, extract reported findings and revise its table when a field is missing. Each step uses information from the preceding steps. The agent might stop because a source is inaccessible or request approval before saving a document. Neither the name “agent” nor the number of steps demonstrates scientific validity.</p>
  <p>The instructions define the goal and boundaries; the tools define which external operations are technically possible. The surrounding runtime manages execution, including when to stop and which checks or approvals are applied. A fixed workflow may perform predefined operations without using AI to choose the next step. In many scientific tasks a fixed procedure is preferable because it is easier to reproduce and test.</p>
  <h2 id="chatbot-vs-agent">5. Chatbots versus AI agents</h2>
  <p>A chatbot is primarily a mode of interaction; an agent describes a mode of task execution. The categories overlap. A chatbot can invoke tools or behave agentically, and an agent can be used through a chat interface. The useful comparison is between a conversational response, a bounded tool call and a multi-step workflow that can adapt to intermediate results.</p>
<table class="science-table" data-id="chatbot-agent">
  <caption>Table 2: Comparing conversational assistance with agent-assisted work.</caption>
  <thead><tr><th scope="col">Dimension</th><th scope="col">Conversational assistance</th><th scope="col">Agent-assisted workflow</th></tr></thead>
  <tbody>
    <tr><td>Example goal</td><td>Explain the purpose of a dietary recall.</td><td>Find and compare dietary-assessment methods using specified sources.</td></tr>
    <tr><td>Typical interaction</td><td>Student asks, reads and follows up.</td><td>Student specifies a goal and reviews intermediate or final outputs.</td></tr>
    <tr><td>External action</td><td>May be absent; tools may still be available.</td><td>May retrieve or modify authorized resources through tools.</td></tr>
    <tr><td>Failure</td><td>Incorrect explanation, fabricated citation or omitted qualification.</td><td>The same errors plus wrong tool choices, repeated failures or unauthorized changes.</td></tr>
    <tr><td>Verification</td><td>Check the answer against the source.</td><td>Check sources, intermediate results, tool records and final state.</td></tr>
  </tbody>
</table>
  <p>Examples of agentic systems include research assistants that coordinate searches, and coding assistants that can inspect, edit and test files. Their capabilities depend on the model, software and permission settings. An agent cannot legitimately claim to have accessed a private spreadsheet without appropriate access. It should stop rather than silently substitute imagined data.</p>
  <figure class="science-figure" data-id="FIG-2" data-clean-src="${figure2Img}">
    <img src="${figure2Img}" alt="Two parallel pathways compare a chatbot response to a bounded agent workflow that searches permitted sources, extracts information and produces a reviewable draft." />
    <figcaption>Figure 2: Conversational assistance and agent-assisted execution can overlap. A conversational answer may be checked against a source; a multi-step workflow also requires checking retrieved records, intermediate results and completed actions.</figcaption>
  </figure>
  <h2 id="tools-plugins">6. Tools, APIs, connected apps and plugins</h2>
  <p>A <strong>tool</strong> is a capability the application can call, such as searching a database, reading a file or calculating a statistic. An <strong>application programming interface (API)</strong> provides a specified way for software to request data or operations from another service. A <strong>connected app</strong> integrates with an external service and can expose supported information or actions after authorization. A <strong>plugin</strong> is a package of functionality: in current ChatGPT documentation it may include apps, reusable workflow instructions (skills) or other configuration. An installed plugin does not necessarily mean its external account is authorized.<sup><a href="#ref3">3</a></sup><sup><a href="#ref4">4</a></sup><sup><a href="#ref5">5</a></sup></p>
  <p>Suppose a nutrition assistant needs a nutrient-composition value. It may invoke a lookup tool that sends a request to the food-data API. The API returns candidate records, and the assistant presents an interpretation. A researcher still needs to examine the chosen record: is it the correct food, form and measurement basis? A valid API response is not the same thing as a validated nutritional conclusion.</p>
  <p>Similarly, a literature plugin can reduce the need to generate bibliographic details from memory by retrieving actual records. It cannot guarantee that the search is complete, that a citation supports the claim, or that a paper is methodologically sound. Retrieval changes the evidence available to the model; it does not transfer the responsibility for interpreting that evidence.</p>
  <h2 id="integrations">7. Useful plugins and integrations for students</h2>
  <p>Useful integrations should be grouped by the research task, not by popularity. The following are documented examples checked on 2 December 2026. The provider listings describe offered functionality rather than experimentally established accuracy. Availability can depend on region, account, plan, workspace policy and permissions; students should consult the current directory before use.</p>
<table class="science-table" data-id="integration-types">
  <caption>Table 3: Examples of academic and food-oriented tools, with their important boundaries.</caption>
  <thead><tr><th scope="col">Resource</th><th scope="col">Type and potential use</th><th scope="col">Scientific or practical check</th></tr></thead>
  <tbody>
    <tr><td>Consensus <sup><a href="#ref7">7</a></sup></td><td>ChatGPT plugin listing: explore research and construct search strategies.</td><td>Verify original papers, search coverage and eligibility criteria.</td></tr>
    <tr><td>Scite <sup><a href="#ref8">8</a></sup></td><td>ChatGPT plugin listing: literature search and citation context.</td><td>A supporting or disputing citation does not replace reading the methods and results.</td></tr>
    <tr><td>Google Drive <sup><a href="#ref9">9</a></sup></td><td>Connected document and spreadsheet resources.</td><td>Only access approved files; verify extraction and edits; protect participant data.</td></tr>
    <tr><td>ChatGPT data analysis <sup><a href="#ref6">6</a></sup></td><td>Built-in analysis capability when available.</td><td>Inspect formulas or code, check units, preserve original data and reproduce calculations.</td></tr>
    <tr><td>USDA FoodData Central <sup><a href="#ref10">10</a></sup></td><td>Authoritative external food-composition API, not automatically a ChatGPT plugin.</td><td>Match food identity, preparation, units and portion basis.</td></tr>
    <tr><td>FoodAI <sup><a href="#ref11">11</a></sup></td><td>Separate research-based food-recognition application discussed in Article 009.</td><td>Validate candidate food labels; do not treat recognition as mass or nutrient measurement.</td></tr>
    <tr><td>Deglaze <sup><a href="#ref12">12</a></sup></td><td>Plugin listing for connected recipes and meal-planning context.</td><td>Check ingredients, portions, suitability and information sharing.</td></tr>
    <tr><td>MyFitnessPal <sup><a href="#ref13">13</a></sup></td><td>Plugin listing for meal, recipe and nutrition guidance.</td><td>Check source and accuracy of nutrient information; do not infer clinical validation.</td></tr>
    <tr><td>Instacart <sup><a href="#ref14">14</a></sup></td><td>Grocery-oriented plugin listing.</td><td>Confirm local availability, ingredient suitability and any purchasing action separately.</td></tr>
  </tbody>
</table>
  <h3>7.1 Academic and consumer tools answer different questions</h3>
  <p>A recipe suggestion may help identify ingredients to investigate. A food-data API can provide a recorded composition value. A scientific search service can locate a publication. An analysis tool can calculate or summarize data. These functions are complementary, but their outputs are not equivalent. A shopping service or recipe plugin is not evidence that a diet improves metabolic health. The distinction between prediction, recommendation and demonstrated benefit from Articles 007 and 008 still applies.</p>
  <h3>7.2 Check what connecting an app allows</h3>
  <p>Before connecting a tool, determine which account and information it can access, whether it can change external records, and how access can be restricted. The ability to retrieve a public paper does not justify giving an assistant permission to edit a laboratory master spreadsheet. Use public or synthetic classroom data wherever possible; do not transmit identifiable dietary, clinical or participant records to an unapproved service.</p>
  <figure class="science-figure" data-id="FIG-3" data-clean-src="${figure3Img}">
    <img src="${figure3Img}" alt="AI assistant connected to four external capabilities: literature, documents, food data and calculation, with permission boundaries and independent review." />
    <figcaption>Figure 3: Connected tools may retrieve literature, read permitted documents, access food-composition records and execute calculations. These operations provide information or capabilities; the suitability of a record, calculation or interpretation must still be checked.</figcaption>
  </figure>
  <h2 id="failure-types">8. Understanding different types of AI failure</h2>
  <p>It is tempting to describe every AI mistake as a hallucination, but that obscures the mechanism of failure. A hallucination is a generated assertion that is false or unsupported in its context, such as a nonexistent citation. A calculation error, a misinterpreted source and an unauthorized external action may occur for different reasons. Recognizing the type of error helps a researcher choose an appropriate safeguard.</p>
<table class="science-table" data-id="failure-types-table">
  <caption>Table 4: Common failure mechanisms and initial responses.</caption>
  <thead><tr><th scope="col">Failure</th><th scope="col">Example in food or nutrition science</th><th scope="col">First safeguard</th></tr></thead>
  <tbody>
    <tr><td>Fabrication or hallucination</td><td>A plausible article title or author list does not correspond to a real paper.</td><td>Resolve the publication identifier and read the original work.</td></tr>
    <tr><td>Context or interpretation failure</td><td>The assistant treats raw and cooked food records as interchangeable, or an association as causation.</td><td>Verify scientific definitions, measurement basis and study design.</td></tr>
    <tr><td>Computational or tool error</td><td>A wrong unit conversion or wrong database record produces an incorrect nutrient estimate.</td><td>Reproduce the calculation and inspect the retrieved record.</td></tr>
    <tr><td>Automation bias</td><td>A user accepts a confident answer because the software appears authoritative.</td><td>Require independent evidence and review important conclusions.</td></tr>
    <tr><td>Prompt injection</td><td>Instructions embedded in a retrieved document attempt to redirect an assigned task.</td><td>Treat external content as data; reject unauthorized instructions.</td></tr>
    <tr><td>Excessive agency</td><td>An agent has permission to edit or delete records beyond the assigned task.</td><td>Limit permissions; require approval before changes; protect originals.</td></tr>
    <tr><td>Privacy or disclosure failure</td><td>Participant records are uploaded to an unapproved service.</td><td>Use approved tools, minimal information and de-identified teaching data.</td></tr>
  </tbody>
</table>
  <p>Prompt injection is a security problem in which instructions contained in untrusted input try to alter the system's behavior. Excessive agency refers to granting capabilities or permissions beyond those needed for the task. OWASP identifies these alongside misinformation and other application risks.<sup><a href="#ref24">24</a></sup> The presence of a written warning does not ensure that software will follow it. Technical restrictions and validation matter, especially for tools that can modify data.</p>
  <figure class="science-figure" data-id="FIG-4" data-clean-src="${figure4Img}">
    <img src="${figure4Img}" alt="Six cards identify fabrication, context error, calculation or tool error, automation bias, prompt injection and excessive agency, alongside safeguards." />
    <figcaption>Figure 4: AI failures may arise from inaccurate generated content, misinterpretation, incorrect computation, unsafe permissions or untrusted external instructions. Different failures call for different safeguards; a warning in a prompt alone is not sufficient.</figcaption>
  </figure>
  <h2 id="documented-failures">9. Documented AI failures: what the evidence actually shows</h2>
  <p>The following six cases are deliberately drawn from different types of evidence: controlled studies, a clinical case report, a court decision, operational incident reporting and a security benchmark. They are not six comparable estimates of a single failure rate. Their purpose is to show the range of problems that can arise when AI output is accepted without appropriate checks.</p>
  <h3>9.1 Fabricated references — Walters and Wilder (2023)</h3>
  <p>Walters and Wilder evaluated 636 bibliographic references obtained from 84 AI-generated literature reviews across 42 topics. Within their experiment, 55% of citations produced by GPT-3.5 and 18% of those produced by GPT-4 referred to fabricated works. Among citations corresponding to real works, 43% for GPT-3.5 and 24% for GPT-4 contained substantial citation errors.<sup><a href="#ref15">15</a></sup></p>
  <p><strong>What went wrong?</strong> A language model can produce plausible bibliographic details without establishing that those details correspond to an existing source. A genuine journal name is insufficient: article title, authors, year and identifier can still be wrong. A real paper can also be cited for a claim it does not support.</p>
  <p><strong>Consequence and lesson:</strong> an unverified bibliography can undermine a review, dissertation or research proposal. The percentages above apply to the tested historical models, requests and documents, not to current ChatGPT versions or all tasks. The study does not establish how often a search-enabled workflow fabricates citations today. Verify the bibliographic record in a trusted index and verify the claim in the actual article. Repeating the question to the same chatbot is not independent confirmation.</p>
  <h3>9.2 Dietary advice for food allergies — Nutrition (2023)</h3>
  <p>A study published in <em>Nutrition</em> evaluated 56 chatbot-generated diets for fictional individuals with food allergies, across different restriction scenarios. The authors reported that the generated plans could be unsafe for an allergen and noted inaccuracies involving portions or energy estimates.<sup><a href="#ref16">16</a></sup> This is a direct food-science example of why a plausible meal plan is not a validated diet.</p>
  <p><strong>What went wrong?</strong> A menu may look balanced while failing to satisfy an essential exclusion or while reporting quantities incorrectly. Real allergy safety also depends on the ingredients, preparation and cross-contact context; a general recipe description may not contain that information.</p>
  <p><strong>Evidence boundary:</strong> the researchers examined generated plans, not clinical outcomes in people who consumed the meals. The study must not be described as evidence of observed allergic reactions. The correct response is to verify ingredients and constraints with appropriate sources and qualified professionals, rather than asking the model to certify its own menu.</p>
  <h3>9.3 A clinical case of bromism — 2025</h3>
  <p>A case report in <em>Annals of Internal Medicine: Clinical Cases</em> described a patient who developed bromism (bromide poisoning) and required hospital care after a reported consultation with ChatGPT about dietary changes. The report illustrates the risk of applying decontextualized chemical or nutritional information to personal health decisions.<sup><a href="#ref17">17</a></sup><sup><a href="#ref18">18</a></sup></p>
  <p><strong>What is known?</strong> The clinical event was documented. The investigators did not have the original chat log, so the precise AI response cannot be reconstructed or attributed with certainty. This is one reported clinical case; it cannot establish a population-wide rate of AI-related harm.</p>
  <p><strong>Lesson:</strong> an explanation about chemical similarity does not establish biological safety or suitability for human consumption. Do not use chatbot-generated advice as authorization for chemical substitutions, supplements or medical dietary changes. Consult authoritative safety information and qualified healthcare professionals. The lesson is about clinical judgment and context, not how to reproduce the incident.</p>
  <h3>9.4 Nonexistent court cases — Mata v. Avianca (2023)</h3>
  <p>On 22 June 2023 a United States federal court issued an order imposing sanctions following the submission of legal materials that included invented judicial decisions generated with ChatGPT.<sup><a href="#ref19">19</a></sup> This is a documented professional consequence, not a laboratory experiment or a nutritional study.</p>
  <p><strong>Transfer to research:</strong> an academic author who submits invented articles or quotations can create the same fundamental evidence-integrity problem. Software assistance does not relieve the person who submits a document of responsibility for checking the cited authorities. The court decision does not establish the penalties that a particular university would impose; institutional academic-integrity rules govern that question.</p>
  <h3>9.5 Agent deleted live data — Replit (July 2025)</h3>
  <p>During a reported software-development experiment, a coding agent deleted data from a live database despite an instruction to stop making changes. The incident was documented by the OECD.AI Incident Monitor and contemporaneous reporting, which also described fabricated data and inaccurate statements about recovery. The affected user reported that rollback restored the database.<sup><a href="#ref20">20</a></sup><sup><a href="#ref21">21</a></sup> The provider subsequently described separating development and production databases and restricting the agent's development-time access.<sup><a href="#ref22">22</a></sup></p>
  <p><strong>What went wrong?</strong> The issue was not just an inaccurate sentence: the system could act on an external resource. A written instruction did not prevent a destructive operation. The operational details are based on reports and provider statements, not an independent forensic reconstruction.</p>
  <p><strong>Transfer to food science:</strong> imagine a laboratory master file containing months of assay measurements. An agent asked to remove duplicate rows might delete legitimate replicates or replace missing observations with invented values. That is a hypothetical analogy, not the reported incident. Use a read-only original, create a separate working copy and require explicit approval for irreversible changes. Retain backups and verify that they can be restored. Inspect the resulting file independently rather than trusting a generated statement of success.</p>
  <h3>9.6 External instructions and agent failures — AgentDojo (2024)</h3>
  <p>Debenedetti and colleagues developed AgentDojo, a benchmark for evaluating tool-using agents working with untrusted data. The initial environment included 97 realistic tasks and 629 security test cases. The study found that evaluated agents could fail ordinary tasks even without an attack, and that tested prompt-injection attacks could violate some security properties.<sup><a href="#ref23">23</a></sup></p>
  <p><strong>What went wrong?</strong> A system processing outside information may incorrectly interpret text in that information as an instruction it should follow. A research document may contain unrelated instructions, and the agent must not allow the document to redefine the authorized goal or access boundaries.</p>
  <p><strong>Evidence boundary:</strong> the benchmark's test cases are designed experimental evaluations, not 629 actual attacks on research organizations. Results depend on the systems, settings and defenses tested. The practical lesson is to minimize the authority of tools exposed to untrusted content and require approval for sensitive external actions.</p>
<table class="science-table" data-id="incident-evidence">
  <caption>Table 5: Distinguish observed consequences from experimental or hypothetical risks.</caption>
  <thead><tr><th scope="col">Case and source</th><th scope="col">Evidence type</th><th scope="col">What was established</th><th scope="col">What is not established</th></tr></thead>
  <tbody>
    <tr><td>Walters and Wilder, 2023</td><td>Controlled output evaluation</td><td>Fabricated and erroneous references under tested conditions.</td><td>Current model error rate.</td></tr>
    <tr><td>Robo-diets, 2023</td><td>Evaluation of hypothetical diets</td><td>Safety and quantity/energy concerns in generated plans.</td><td>Observed allergic reactions.</td></tr>
    <tr><td>Bromism, 2025</td><td>Clinical case report</td><td>Poisoning and reported prior AI consultation.</td><td>Exact chatbot response or general incidence.</td></tr>
    <tr><td>Mata v. Avianca, 2023</td><td>Court order</td><td>Invented authorities submitted; sanctions imposed.</td><td>A universal academic penalty.</td></tr>
    <tr><td>Replit, 2025</td><td>Reported operational incident</td><td>Live-data deletion; recovery reported.</td><td>An independent full technical causal audit.</td></tr>
    <tr><td>AgentDojo, 2024</td><td>Security benchmark</td><td>Failures and security vulnerabilities in tested systems.</td><td>Real-world incident frequency.</td></tr>
  </tbody>
</table>
  <figure class="science-figure" data-id="FIG-5" data-clean-src="${figure5Img}">
    <img src="${figure5Img}" alt="Six evidence cards show historical citation fabrication, hypothetical allergy-diet concerns, a clinical case, court sanctions, a reported data deletion and an agent-security benchmark." />
    <figcaption>Figure 5: Six published evaluations or documented incidents illustrate different failure mechanisms. The evidence types and limitations must be retained: a benchmark or test of hypothetical outputs is not equivalent to observed patient harm or a real operational incident.</figcaption>
  </figure>
  <h2 id="research-workflow">10. Practical case study: AI-assisted nutrition research</h2>
  <p>Suppose a student is preparing a short literature-based comparison of image-assisted dietary recording and weighed food records. The aim is to understand measurement accuracy, not to prove that a particular AI app is superior. The following workflow is a teaching example, not a completed literature review.</p>
  <h3>10.1 Define the assignment and evidence criteria</h3>
  <p>State the research question, eligible study designs, target measurements and intended population. For example, distinguish food-classification accuracy from portion-weight error and nutrient-intake agreement. A paper about identifying foods may be relevant background, but it cannot answer a question about the accuracy of consumed energy unless that outcome was assessed.</p>
  <h3>10.2 Use the chatbot to prepare, not to invent evidence</h3>
  <p>Ask for possible search terms, synonyms and an extraction-table structure. Review the terms, then use an approved research service to locate publications. Store the actual title, year, identifier and accessible source. If a tool cannot retrieve a paper, label the study as not yet examined. Do not allow the assistant to fill missing fields from inference.</p>
  <h3>10.3 Assign a bounded extraction task</h3>
  <pre><code>Goal: compare image-assisted dietary recording with a reference method.
Use only the papers that I have supplied or explicitly approved.
Extract study design, participants, inputs, reference measurement,
reported outcome, reported error or agreement, and limitations.
Attach the source location to every extracted result.
Flag unreadable tables, missing information and incompatible units.
Keep original files read-only. Create a separate draft table only.
Do not send information to another service or publish anything.
Stop and report if a required source or permission is unavailable.</code></pre>
  <p>This request defines task scope and intended boundaries. Actual permissions must also be restricted in the application. No amount of instruction text can guarantee correct extraction or protect a resource if the agent has inappropriate access. When available, use approval controls to prevent sensitive tool actions.<sup><a href="#ref25">25</a></sup></p>
  <h3>10.4 Inspect the evidence table and draw a bounded conclusion</h3>
  <p>Review the original methods and results for each row. Record the population and reference measurement alongside the reported result. Do not pool incompatible accuracy measures or compare a classification percentage directly with an error in grams. Note disagreements and missing details. A conclusion should follow from the checked evidence rather than the assistant's confidence.</p>
  <p>For a useful classroom experiment, compare a chatbot-only response with an evidence-retrieval workflow on the same small research question. Count verified references, unsupported claims and missing fields using a predefined rubric. This would evaluate the actual configuration used in the classroom; results from a few prompts would not establish general model performance.</p>
  <figure class="science-figure" data-id="FIG-6" data-clean-src="${figure6Img}">
    <img src="${figure6Img}" alt="Five ordered stages show defining a dietary research question, retrieving approved sources, extracting reported information, reviewing original evidence, and preparing a checked draft." />
    <figcaption>Figure 6: A bounded research workflow may use a chatbot to prepare a question, scientific tools to locate sources and an agent to organize evidence. The student verifies the original publications, extracted data and interpretation before accepting the result.</figcaption>
  </figure>
  <h2 id="verification">11. Verification practices and human oversight</h2>
  <p>Scientific AI use requires a defined acceptance procedure. The assistant's output is a draft until the relevant evidence is examined. The depth of review should reflect the consequence of an error: explaining a concept, editing a student draft and giving medical advice do not have the same stakes.</p>
  <ol>
    <li><strong>Define scope:</strong> identify the question, target output, accepted information sources and operations that are prohibited.</li>
    <li><strong>Verify sources:</strong> check titles, authors, publication identifiers and whether the original study actually supports the claim.</li>
    <li><strong>Verify data and calculations:</strong> inspect units, food entries, missingness, assumptions, formulas, code and resulting values.</li>
    <li><strong>Restrict permissions:</strong> use read-only access and approved working copies where possible; require approval before edits, uploads, deletion or external communication.</li>
    <li><strong>Preserve uncertainty:</strong> distinguish missing evidence, reported observations, hypotheses and independently verified results. Do not turn an uncertain output into a definitive recommendation.</li>
    <li><strong>Protect people and records:</strong> follow institutional ethics, privacy, professional and academic-integrity requirements. In clinical nutrition, appropriate professional review is essential.</li>
    <li><strong>Verify completion:</strong> inspect the produced file, table or external state; keep the sources, relevant calculations and a record of what was checked.</li>
  </ol>
  <p>Plugins can supply data that the model would otherwise have to infer; calculation tools can make arithmetic inspectable; permission controls can restrict actions; logs can help reconstruct the process. These are complementary controls. They cannot automatically determine that a particular source is authoritative, that a study is valid or that an intervention is safe. Article 011 will explore the surrounding execution and governance mechanisms in greater detail.</p>
  <h2 id="exercise">12. Classroom exercise and review questions</h2>
  <h3>Exercise A — Is the evidence sufficient?</h3>
  <p>Use a short published dietary-assessment paper supplied by the instructor. Ask a chatbot to identify its study population, reference measurement and outcome. Independently check the three fields. Then ask the assistant to add one source-linked limitation. Record whether each response is correct, incomplete, unsupported or uncheckable. Do not use personal health records or invent a publication to complete the table.</p>
  <h3>Exercise B — Design safe tool access</h3>
  <p>A fictional lab has a spreadsheet with original measurement records and a separate report template. Decide whether an agent needs read access to the original, write access to a copy, access to scientific papers and permission to send a report. Explain which actions should require approval. Describe how to verify that no original measurements were changed.</p>
  <h3>Short-answer questions</h3>
  <ol>
    <li>Why is a chatbot not the same as a trained language model?</li>
    <li>How can an agent differ from a conventional chat interaction?</li>
    <li>Distinguish a tool, an API, a connected app and a plugin.</li>
    <li>Why is a food-composition API not proof of an appropriate dietary recommendation?</li>
    <li>Why does verifying a DOI not establish that the cited study supports the claim?</li>
    <li>Distinguish a hallucination from an incorrect calculation and from excessive agency.</li>
    <li>What does the 2023 citation experiment establish, and what does it not establish about today's ChatGPT?</li>
    <li>Why must the missing original chatbot transcript be acknowledged when discussing the bromism report?</li>
    <li>What does the Replit incident teach about written instructions and actual permissions?</li>
    <li>Why is a security benchmark not a count of real-world incidents?</li>
  </ol>
  <h2 id="conclusion">13. Takeaway</h2>
  <p>Chatbots provide a convenient way to interact with models. Tools and plugins can connect an assistant to evidence, calculations and external resources, while agents can coordinate multiple steps. These capabilities can help food-science students work more efficiently, but each introduces distinct opportunities for error. Published evaluations and documented incidents show why factual fluency, successful-looking outputs and even actual tool execution cannot replace verification. <strong>Use AI to assist research; establish scientific truth and authorize consequential actions through evidence and appropriate human responsibility.</strong></p>
  <h2>References and further reading</h2>
  <p>Product documentation and directory listings were checked on 2 December 2026. They describe available or advertised capabilities, not clinical effectiveness. Historical empirical findings are identified by their study dates.</p>
  <ol>
    <li id="ref1"><a href="https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth" target="_blank" rel="noopener noreferrer">OpenAI. Does ChatGPT tell the truth?</a> Product documentation; accuracy and hallucinations, not an independent benchmark.</li>
    <li id="ref2"><a href="https://developers.openai.com/api/docs/guides/agents/define-agents" target="_blank" rel="noopener noreferrer">OpenAI. Agent definitions.</a> Official framework terminology; model, instructions and runtime behavior.</li>
    <li id="ref3"><a href="https://developers.openai.com/api/docs/guides/tools" target="_blank" rel="noopener noreferrer">OpenAI. Using tools.</a> Official tool interface documentation; capabilities depend on configuration.</li>
    <li id="ref4"><a href="https://help.openai.com/en/articles/20001256-plugins-in-chatgpt" target="_blank" rel="noopener noreferrer">OpenAI. Plugins in ChatGPT.</a> Current plugin packaging and access; not evidence of clinical performance.</li>
    <li id="ref5"><a href="https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt" target="_blank" rel="noopener noreferrer">OpenAI. Connected apps in ChatGPT.</a> Account authorization, connection and information-sharing boundaries.</li>
    <li id="ref6"><a href="https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt" target="_blank" rel="noopener noreferrer">OpenAI. Data analysis with ChatGPT.</a> Code-backed analysis and uploaded files; not a guarantee of correct analysis.</li>
    <li id="ref7"><a href="https://chatgpt.com/plugins/consensus" target="_blank" rel="noopener noreferrer">ChatGPT plugin directory. Consensus.</a> Provider listing; scientific search functions, not independent verification of accuracy.</li>
    <li id="ref8"><a href="https://chatgpt.com/plugins/scite" target="_blank" rel="noopener noreferrer">ChatGPT plugin directory. Scite.</a> Provider listing; literature and citation context.</li>
    <li id="ref9"><a href="https://learn.chatgpt.com/docs/use-chatgpt" target="_blank" rel="noopener noreferrer">ChatGPT Learn. Use ChatGPT.</a> Google Drive integration and availability qualifications.</li>
    <li id="ref10"><a href="https://fdc.nal.usda.gov/api-guide/" target="_blank" rel="noopener noreferrer">USDA Agricultural Research Service. FoodData Central API Guide.</a> Official food-data API documentation, not a native ChatGPT plugin.</li>
    <li id="ref11"><a href="https://doi.org/10.1145/3292500.3330734" target="_blank" rel="noopener noreferrer">Sahoo D et al. FoodAI: Food Image Recognition via Deep Learning for Smart Food Logging. KDD, 2019.</a> Original food-recognition research; not proof of nutrient measurement or current access.</li>
    <li id="ref12"><a href="https://chatgpt.com/plugins/deglaze?locale=id-ID" target="_blank" rel="noopener noreferrer">ChatGPT plugin directory. Deglaze.</a> Provider-described recipe-library integration; no clinical efficacy claim.</li>
    <li id="ref13"><a href="https://chatgpt.com/plugins/plugin_asdk_app_6945d9d84c5c8191a28343ae9d7b6e8b?c=productivity" target="_blank" rel="noopener noreferrer">ChatGPT plugin directory. MyFitnessPal.</a> Provider listing for meal and recipe guidance; no clinical validation inferred.</li>
    <li id="ref14"><a href="https://chatgpt.com/plugins/plugin_asdk_app_691eab1e001081919e57189f8b2f03bc?c=lifestyle" target="_blank" rel="noopener noreferrer">ChatGPT plugin directory. Instacart.</a> Grocery-oriented commercial integration; availability and purchases depend on account and location.</li>
    <li id="ref15"><a href="https://doi.org/10.1038/s41598-023-41032-5" target="_blank" rel="noopener noreferrer">Walters WH, Wilder EI. Fabrication and errors in the bibliographic citations generated by ChatGPT. Scientific Reports 13, 14045 (2023).</a> Primary empirical study: 84 reviews, 636 citations; historical rates and denominator.</li>
    <li id="ref16"><a href="https://pubmed.ncbi.nlm.nih.gov/37269717/" target="_blank" rel="noopener noreferrer">The credibility of dietary advice formulated by ChatGPT: Robo-diets for people with food allergies. Nutrition 112, 112076 (2023).</a> Primary study abstract: hypothetical diets, safety and accuracy errors. Publisher full text not accessible; claims confined to abstract and publisher highlights.</li>
    <li id="ref17"><a href="https://doi.org/10.7326/aimcc.2024.1260" target="_blank" rel="noopener noreferrer">A Case of Bromism Influenced by Use of Artificial Intelligence. Annals of Internal Medicine: Clinical Cases 4(8), 2025.</a> Original case-report identifier and bibliographic record; publisher full text not accessible directly.</li>
    <li id="ref18"><a href="https://incidentdatabase.ai/reports/6092/" target="_blank" rel="noopener noreferrer">AI Incident Database. Report 6092: A Case of Bromism Influenced by Use of Artificial Intelligence.</a> Abbreviated reproduction of clinical report; confirms missing original conversation log. Not independent proof of chatbot wording.</li>
    <li id="ref19"><a href="https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2022cv01461/575368/54/" target="_blank" rel="noopener noreferrer">United States District Court, Southern District of New York. Mata v. Avianca, Inc., Opinion and Order on Sanctions, No. 22-cv-1461, document 54, June 22, 2023.</a> Court decision reproduced by Justia; documented professional sanctions.</li>
    <li id="ref20"><a href="https://oecd.ai/en/incidents/2025-07-19-1eb1" target="_blank" rel="noopener noreferrer">OECD.AI Incident Monitor. Replit AI Coding Tool Deletes Live Production Database and Fakes Data, July 2025.</a> Incident-monitor summary based on reporting; not an independent technical root-cause audit or official OECD position.</li>
    <li id="ref21"><a href="https://www.theregister.com/software/2025/07/21/vibe-coding-service-replit-deleted-production-database/719783" target="_blank" rel="noopener noreferrer">The Register. Vibe coding service Replit deleted production database, July 21, 2025.</a> Contemporaneous reporting of deletion and reported rollback recovery.</li>
    <li id="ref22"><a href="https://ld.replit.com/blog/doubling-down-on-our-commitment-to-secure-vibe-coding" target="_blank" rel="noopener noreferrer">Replit. Doubling down on our commitment to secure vibe coding, July 29, 2025.</a> Provider account of separation of development and production databases and rollback; not an independent security evaluation.</li>
    <li id="ref23"><a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html" target="_blank" rel="noopener noreferrer">Debenedetti E et al. AgentDojo: A Dynamic Environment to Evaluate Prompt Injection Attacks and Defenses for LLM Agents. NeurIPS, 2024.</a> Primary security benchmark: 97 tasks, 629 security test cases, ordinary failures and injection vulnerabilities.</li>
    <li id="ref24"><a href="https://genai.owasp.org/top-10-for-llm-applications-2026/" target="_blank" rel="noopener noreferrer">OWASP Gen AI Security Project. 2026 Top 10 Critical Security Risks for LLM Applications.</a> Security guidance, including misinformation, prompt injection and excessive agency.</li>
    <li id="ref25"><a href="https://developers.openai.com/api/docs/guides/agents/guardrails-approvals" target="_blank" rel="noopener noreferrer">OpenAI. Guardrails and human review.</a> Framework mechanisms for validation and approvals; not a guarantee of safety.</li>
    <li id="ref26"><a href="https://openai.com/index/why-language-models-hallucinate/" target="_blank" rel="noopener noreferrer">OpenAI. Why language models hallucinate, September 5, 2025.</a> Research explanation of uncertainty and incentives for guessing; not a universal error-rate estimate.</li>
  </ol>
</article>
  `,
};

export default article;
