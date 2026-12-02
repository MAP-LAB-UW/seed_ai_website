const clusters = {
  cluster1: {
    name: "Cluster 1",

    description:
      "The current facet map covers 17 dimensions of student understanding about confidence intervals.",

    facets: {
      learningGoals: [
        {
          id: "A1",
          description:
            "Students understand that as sample size increases, standard errors of sampling distribution become smaller, sampling distribution will become more packed.",
        },
        {
          id: "A2",
          description:
            "Students understand that as sample size increases, sampling distribution will be closer to normal distribution (it does not mirror population distribution).",
        },
        {
          id: "A3",
          description:
            "Students understand that the mean of a sampling distribution equals population mean.",
        },
        {
          id: "A4",
          description:
            "Students can correctly interpret the confidence level as the percentage of times (i.e., understand the implications of replications).",
        },
        {
          id: "A5",
          description:
            "Students understand CI is used to capture true population parameter, not sample statistics.",
        },
        {
          id: "A6",
          description:
            "Students understand the relationship between CI width and critical value.",
        },
        {
          id: "A7",
          description:
            "Students understand the relationship between CI width and standard error.",
        },
      ],

      misconceptions: [
        {
          id: "B8",
          description:
            "Sampling distribution is derived from a single dataset or is the same as sample distribution.",
        },
        {
          id: "B9",
          description: "Sampling distribution mirrors population distribution.",
        },
        {
          id: "B10",
          description:
            "As sample size increases, sampling distribution will be more spread out.",
        },
        {
          id: "B11",
          description:
            "As sample size increases, sampling distribution will be closer to population distribution  (too general, LLM frequently map students’ reasoning to B11 even though the evidence is not direct or sufficient).",
        },
        {
          id: "B12",
          description:
            "Sampling distribution of sample mean will always follow a normal distribution regardless of sample size or population distribution shape.",
        },
        {
          id: "B13",
          description:
            "The mean of the sampling distribution depends on sample size.",
        },
        {
          id: "B14",
          description:
            "For any particular sample, sample mean from a larger sample size will always be closer to mean (misunderstand the randomness in sample means).",
        },
        {
          id: "B15",
          description:
            "CI is interpreted as probabilities of including either true population means or whichever to be inferred about.",
        },
        {
          id: "B16",
          description:
            "CI estimates sample statistics (e.g., mean) or true scores or sample data instead of population parameters.",
        },
        {
          id: "B17",
          description:
            "Higher confidence leads to more precise estimate, and hence shorter interval.",
        },
      ],
    },

    items: [
      {
        id: 2,

        question:
          "A researcher surveys a random sample of n=200 customers at a grocery chain and computes a 90% confidence interval for the mean weekly grocery spending of all customers at this chain. The resulting interval is (78.40, 93.20). Which of the following is a valid interpretation of this interval?",

        type: "multiple_choice",

        options: [
          "There is a 90% probability that the true mean weekly grocery spending of all customers at this chain is between 78.40 and 93.20.",
          "We are 90% confident that the true mean weekly grocery spending of all customers at this chain is between 78.40 and 93.20.",
          "We are 90% confident that the mean weekly grocery spending of the 200 sampled customers is between 78.40 and 93.20.",
          "90% of the 200 customers in the sample spend between 78.40 and 93.20 per week on groceries.",
        ],

        matrix: [
          [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
          [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
        ],
      },

      {
        id: 5,

        question:
          "A researcher draws a random sample of n=16 from a population with mean \\(\\mu=80\\) and standard deviation \\(\\sigma=20\\), and constructs a 95% confidence interval for the population mean. She then draws a second random sample of n=64 from the same population and constructs another 95% confidence interval. Compared to the interval from the first sample (n=16), the 95% confidence interval from the second sample (n=64) will definitely be:",

        type: "multiple_choice",

        options: [
          "Half as wide, because the standard error is halved when n increases from 16 to 64.",
          "Half as wide, and the sample mean from the second sample will definitely be closer to \\(\\mu=80\\) than the first sample mean.",
          "One-quarter as wide, because n is quadrupled from 16 to 64.",
          "Wider, because using a larger sample introduces more variability into the sampling distribution.",
        ],

        matrix: [
          [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        ],
      },

      {
        id: 8,

        question:
          "A city's household electricity usage is right-skewed with a population mean of \\(\\mu =900 \\) kWh and a population standard deviation of \\(\\sigma=300\\) kWh. A researcher draws random samples of size n=100 from this population and constructs the sampling distribution of the sample mean \\(\\bar{x}\\). Which of the following best describes the shape and mean of this sampling distribution?",

        type: "multiple_choice",

        options: [
          "Approximately normal with a mean of 900 kWh.",
          "Right-skewed with a mean of 900 kWh.",
          "Approximately normal with a mean of \\( \\frac{900}{\\sqrt{100}} = 90 \\)  kWh.",
          "Right-skewed with a mean of \\( \\frac{900}{\\sqrt{100}} = 90 \\) kWh.",
        ],

        matrix: [
          [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0],
        ],
      },

      {
        id: 11,

        question:
          "A city's household water usage follows a strongly right-skewed distribution with mean \\(\\mu=80\\) and standard deviation \\(\\sigma=30\\). A researcher first draws many random samples of size n=5 and then repeats the process with samples of size n=100. What should she expect to see?",

        type: "multiple_choice",

        options: [
          "Both distributions of sample means will be right-skewed, matching the population distribution.",
          "Both distributions will be approximately normal, even for n=5.",
          "The distribution for n=5 will still be noticeably skewed, but the distribution for n=100 will be approximately normal.",
          "The distribution for n=5 will be approximately normal, but the distribution for n=100 will become right-skewed.",
        ],

        matrix: [
          [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        ],
      },

      {
        id: 18,

        question:
          "A researcher draws random samples from a right-skewed population with mean \\(\\mu=200\\) and standard deviation \\(\\sigma=40\\). She first uses samples of size n=16 and constructs 95% confidence intervals for \\(\\mu\\). She then switches to samples of size n=64. Compared to the intervals based on n=16, how will the intervals based on n=64 change, and why?",

        type: "multiple_choice",

        options: [
          "They will be narrower, because the standard error decreases from \\(\\frac{40}{\\sqrt{16}}=10\\) to \\(\\frac{40}{\\sqrt{64}}=5\\).",
          "They will be wider because a larger sample captures more population variability.",
          "They will be narrower because the sampling distribution more closely mirrors the right-skewed population.",
          "They will be wider because the sampling distribution more closely matches the population's spread.",
        ],

        matrix: [
          [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
        ],
      },

      {
        id: 19,

        question:
          "A population of household incomes in a small town is strongly right-skewed with a mean of \\(\\mu=48,000\\) and a standard deviation of \\(\\sigma=15,000\\). A researcher draws all possible random samples of size n=100 and plots the sampling distribution of the sample mean. Which statement best describes this sampling distribution?",

        type: "multiple_choice",

        options: [
          "It is approximately normal with a mean of 48,000.",
          "It is strongly right-skewed with a mean of 48,000.",
          "It is always exactly normal with a mean of 48,000, even if n were as small as 5.",
          "It is approximately normal with a mean that depends on sample size.",
        ],

        matrix: [
          [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
          [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        ],
      },

      {
        id: 37,

        question:
          "A researcher draws a random sample of n=100 employees and computes a 95% confidence interval for the mean commute time: (22.4, 31.6) minutes. She then considers drawing a new sample of n=400 employees. Which of the following correctly describes what would happen?",

        type: "multiple_choice",

        options: [
          "The new interval would be wider because the larger sample produces a more spread-out sampling distribution, and it would estimate the true population mean commute time.",
          "The new interval would be narrower because standard error decreases, and it would estimate the true population mean commute time.",
          "The new interval would be narrower because standard error decreases, and it would more precisely estimate the sample mean commute time.",
          "The new interval would be wider because the larger sample produces a more spread-out sampling distribution and would estimate the sample mean.",
        ],

        matrix: [
          [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
          [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
        ],
      },

      {
        id: 41,

        question:
          "A researcher collects a random sample of n=50 wait times at a hospital emergency room. The sample data are heavily right-skewed. She computes a 95% confidence interval of (42.3, 58.1) minutes. Which conclusion is valid?",

        type: "multiple_choice",

        options: [
          "We are 95% confident that the true mean wait time for all patients is between 42.3 and 58.1 minutes.",
          "We are 95% confident that the mean wait time of the 50 sampled patients is between 42.3 and 58.1 minutes.",
          "The confidence interval is invalid because the sample data are skewed.",
          "We are 95% confident that each observed wait time falls between 42.3 and 58.1 minutes.",
        ],

        matrix: [
          [0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
          [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        ],
      },

      {
        id: 46,

        question:
          "A population of household electricity bills is strongly right-skewed with mean \\(\\mu=120\\) dollars and standard deviation \\(\\sigma=40\\) dollars. A researcher repeatedly draws random samples of size n=100 and plots the distribution of the resulting sample means. Which of the following best describes the shape and center?",

        type: "multiple_choice",

        options: [
          "Approximately normal with a mean of 120 dollars.",
          "Strongly right-skewed with a mean of 120 dollars.",
          "Approximately normal with a mean of \\(\\frac{120}{\\sqrt{100}}= 12 \\) dollars.",
          "Strongly right-skewed with a mean of \\(\\frac{120}{\\sqrt{100}}= 12 \\)  dollars.",
        ],

        matrix: [
          [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
          [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        ],
      },

      {
        id: 50,

        question:
          "A researcher draws random samples from a population with mean \\(\\mu=200\\) and standard deviation \\(\\sigma=40\\). She takes one sample of n=16 and obtains \\(\\bar{x}_1=196\\), and another sample of n=400 and obtains \\(\\bar{x}_2=203\\). She then constructs a 95% confidence interval from the larger sample. Which statement correctly describes her results?",

        type: "multiple_choice",

        options: [
          "The larger sample mean must be closer to \\(\\mu\\) because larger samples always produce sample means closer to the population mean.",
          "The 95% confidence interval from the larger sample estimates the true population mean \\(\\mu\\), which equals the mean of the sampling distribution regardless of sample size.",
          "The interval estimates the sample mean \\(\\bar{x}_2=203\\), and the mean of the sampling distribution equals \\(\\mu\\) regardless of sample size.",
          "The confidence interval estimates the true population mean \\(\\mu\\), and a larger sample always produces a sample mean closer to \\(\\mu\\).",
        ],

        matrix: [
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
          [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
          [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        ],
      },
    ],
  },
};

function getFacetIds(clusterId) {
  const cluster = clusters[clusterId];

  const learningGoals = cluster.facets.learningGoals.map((facet) => facet.id);

  const misconceptions = cluster.facets.misconceptions.map((facet) => facet.id);

  return [...learningGoals, ...misconceptions];
}

function renderFacets(clusterId) {
  const cluster = clusters[clusterId];

  const container = document.getElementById("facets-container");

  const description = document.getElementById("facet-description");

  description.textContent = cluster.description;

  const learningGoals = cluster.facets.learningGoals
    .map(
      (facet) => `
      <div class="facet">
        <strong>${facet.id}</strong>

        <span>
          ${facet.description}
        </span>
      </div>
    `,
    )
    .join("");

  const misconceptions = cluster.facets.misconceptions
    .map(
      (facet) => `
      <div class="facet">
        <strong>${facet.id}</strong>

        <span>
          ${facet.description}
        </span>
      </div>
    `,
    )
    .join("");

  container.innerHTML = `
    <div class="facet-columns">

      <div class="facet-box">
        <h3>Learning Goals (A-Facets)</h3>

        ${learningGoals}
      </div>


      <div class="facet-box">
        <h3>Misconceptions (B-Facets)</h3>

        ${misconceptions}
      </div>

    </div>
  `;
}

function buildMatrix(clusterId, item, hidden = true) {
  const facets = getFacetIds(clusterId);

  const hiddenClass = hidden ? "hidden" : "";

  let html = `
    <div
      class="matrix-container ${hiddenClass}"
      id="matrix-${clusterId}-${item.id}"
    >

      <table>

        <thead>
          <tr>
            <th>Option</th>

            ${facets.map((facet) => `<th>${facet}</th>`).join("")}

          </tr>
        </thead>

        <tbody>
  `;

  item.matrix.forEach((row, index) => {
    html += `
      <tr>

        <th>
          ${String.fromCharCode(65 + index)}
        </th>

        ${row.map((value) => `<td>${value}</td>`).join("")}

      </tr>
    `;
  });

  html += `
        </tbody>
      </table>
    </div>
  `;

  return html;
}

function renderItems(clusterId) {
  const container = document.getElementById("items-container");

  container.innerHTML = "";

  const items = clusters[clusterId].items;

  items.forEach((item) => {
    const card = document.createElement("div");

    card.className = "item-card";

    // Images
    let imagesHtml = "";

    if (item.images) {
      imagesHtml = item.images
        .map(
          (image) => `
            <img
              src="${image}"
              class="item-image"
              alt="Illustration for Item ${item.id}"
            >
          `,
        )
        .join("");
    }

    // Multiple-choice options
    let optionsHtml = "";

    if (item.type === "multiple_choice" && item.options) {
      optionsHtml = `
        <ul class="options">

          ${item.options
            .map(
              (option, index) => `
                <li>
                  <strong>
                    ${String.fromCharCode(65 + index)}.
                  </strong>

                  ${option}
                </li>
              `,
            )
            .join("")}

        </ul>
      `;
    }

    // Open-response prompts
    let promptsHtml = "";

    if (item.type === "open_response" && item.prompts) {
      promptsHtml = `
        <div class="open-response">

          ${item.prompts
            .map(
              (prompt) => `
                <div class="response-prompt">
                  ${prompt}
                </div>
              `,
            )
            .join("")}

        </div>
      `;
    }

    // Q-matrix
    let matrixHtml = "";

    if (item.matrix && item.matrix.length > 0) {
      matrixHtml = `
        <button
          onclick="
            toggleMatrix(
              '${clusterId}',
              '${item.id}',
              this
            )
          "
        >
          View Q-Matrix
        </button>

        ${buildMatrix(clusterId, item, true)}
      `;
    }

    card.innerHTML = `
      <h3>
        Item ${item.id}
      </h3>

      <p class="question">
        ${item.question}
      </p>

      ${imagesHtml}

      ${optionsHtml}

      ${promptsHtml}

      ${matrixHtml}
    `;

    container.appendChild(card);
  });

  if (window.MathJax) {
    MathJax.typesetPromise();
  }
}

function toggleMatrix(clusterId, itemId, button) {
  const matrix = document.getElementById(`matrix-${clusterId}-${itemId}`);

  matrix.classList.toggle("hidden");

  if (matrix.classList.contains("hidden")) {
    button.textContent = "View Q-Matrix";
  } else {
    button.textContent = "Hide Q-Matrix";
  }
}

function renderSummary(clusterId) {
  const summary = document.getElementById("matrix-summary");

  summary.innerHTML = "";

  const items = clusters[clusterId].items;

  items.forEach((item) => {
    const section = document.createElement("div");

    section.className = "matrix-item";

    section.innerHTML = `
      <h3>
        Item ${item.id}
      </h3>

      ${buildMatrix(clusterId, item, false)}
    `;

    summary.appendChild(section);
  });
}

function renderCluster(clusterId) {
  renderFacets(clusterId);
  renderItems(clusterId);
  renderSummary(clusterId);
}

const clusterID = "cluster1";

renderCluster(clusterID);
