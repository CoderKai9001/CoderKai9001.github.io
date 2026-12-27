/*
 * CV content, rendered on cv.html.
 *
 * Each section is one of:
 *   { title, summary }
 *   { title, entries: [{ title, org, location, dates, summary, highlights }] }
 *   { title, publications: true }   (pulls from data/publications.js)
 *   { title, skills: [{ name, items }] }
 * All text fields accept HTML.
 */
window.CV = {
  pdf: "assets/pdf/Aditya_Vadali_CV.pdf",
  resume: "assets/pdf/AdityaVadaliResume.pdf",

  sections: [
    {
      title: "Research Interests",
      summary:
        "Robot learning, visual navigation, spatial intelligence, 3D computer vision, foundation models for robotics, and reinforcement learning.",
    },
    {
      title: "Education",
      entries: [
        {
          title: "B.Tech in Computer Science and MS by Research in Computer Science (CSD)",
          org: '<a href="https://www.iiit.ac.in/">International Institute of Information Technology, Hyderabad</a>',
          dates: "Aug 2023 – May 2028 (expected)",
          summary: "<strong>CGPA: 8.09/10</strong>",
        },
      ],
    },
    { title: "Publications", publications: true },
    {
      title: "Research Experience",
      entries: [
        {
          title: "Undergraduate Researcher",
          org: '<a href="https://robotics.iiit.ac.in/">Robotics Research Centre (RRC), IIIT Hyderabad</a>',
          dates: "Aug 2024 – Present",
          summary:
            'Advisor: <a href="https://madhavak-iiith.github.io/">Prof. K. Madhava Krishna</a> &middot; Collaborator: <a href="https://oravus.github.io/">Prof. Sourav Garg</a>',
        },
        {
          title: "Precise Visual Navigation and Robotic Docking",
          dates: "Ongoing",
          highlights: [
            "Investigating vision-based approaches for precise last-mile navigation and goal-relative pose alignment in mobile robots.",
            "Targeting sub-centimeter translational and sub-degree rotational accuracy under goal-visible conditions, with applications to autonomous charging, vehicle parking, and precision forklift-to-pallet alignment.",
          ],
        },
        {
          title: '<a href="https://plann3r.github.io/">Plann3r</a> — 3D Foundation Models for Visual Navigation',
          dates: "CoRL 2026, first author",
          highlights: [
            "Led the development of a visual navigation framework leveraging pretrained 3D foundation models for geometry-aware navigation planning.",
            "Adapted VGGT with a goal-conditioned prediction head to estimate geodesic planning costmaps directly from RGB observations.",
            "Conducted systematic ablations, baseline comparisons, and navigation experiments on HM3D environments.",
            "Designed and executed rebuttal experiments addressing single-traversal assumptions, loop closure, retrieval noise, and statistical confidence in evaluation results.",
            "Led manuscript preparation, experimental evaluation, and the peer-review rebuttal process.",
          ],
        },
        {
          title: '<a href="https://pixelloop-nav.github.io/">PixelLoop</a> — Loop-Augmented Topological Navigation',
          dates: "IROS 2026, third author",
          highlights: [
            "Co-developed a pixel-level loop-detection pipeline to augment visual topological maps with shortcut connections.",
            "Extended existing topological navigation methods, including MASt3R-Nav, to improve planning across previously traversed environments.",
            "Contributed to benchmark evaluations, ablation studies, real-world robotic experiments, and manuscript preparation.",
          ],
        },
        {
          title: "Deep Learning-Based Visual Servoing",
          dates: "2024",
          highlights: [
            "Investigated learning-based visual servoing approaches, focusing on RTVS and Imagine2Servo.",
            "Restored existing research implementations and developed an evaluation pipeline to analyze performance across varying viewpoint angles and goal distances.",
          ],
        },
      ],
    },
    {
      title: "Awards &amp; Hackathons",
      entries: [
        {
          title: "Most Impactful Project — HackIIIT 2026",
          org: "IIIT Hyderabad",
          dates: "Feb 2026",
          highlights: [
            "Built a mess crowd-prediction system leveraging live QR-scan data and ARMA time-series forecasting.",
            "Integrated the system into the official MyIIIT application, serving over 1,000 students daily.",
          ],
        },
        {
          title: "Third Place — Lloyds Banking Group Hackathon",
          dates: "Dec 2025",
          summary:
            "Developed an agentic AI system on Google Cloud for identifying and resolving data inconsistencies through human-in-the-loop workflows.",
        },
        {
          title: "First Place — Megathon 2025",
          org: "IIIT Hyderabad (Qualcomm-sponsored)",
          dates: "Oct 2025",
          summary:
            "Developed SnapGen, a prompt-driven generative image editing application powered by Stable Diffusion, deployed on-device using the Qualcomm QIDK NPU.",
        },
        {
          title: "Second Place — Megathon 2024",
          org: "IIIT Hyderabad (Qualcomm-sponsored)",
          dates: "Oct 2024",
          summary:
            "Developed an on-device intelligent yoga instructor leveraging human pose estimation and joint-angle analysis for real-time corrective feedback.",
        },
      ],
    },
    {
      title: "Selected Projects",
      entries: [
        {
          title: '<a href="https://github.com/CoderKai9001/Splatt3r-SFM">Splatt3r-SfM</a> — Multi-View 3D Gaussian Splatting',
          dates: "2025",
          highlights: [
            "Extended pairwise feed-forward Gaussian splatting to multi-view scene reconstruction by integrating Splatt3r with MASt3R-SfM.",
            "Fused pairwise Gaussian predictions into globally aligned scene representations for novel-view synthesis from unposed images.",
          ],
        },
        {
          title: '<a href="https://github.com/CoderKai9001/NoMaD-RPN">NoMaD Deployment on Pioneer P3DX</a>',
          dates: "2025",
          highlights: [
            "Deployed a learning-based image-goal navigation policy on a Pioneer P3DX mobile robot using ROS.",
            "Integrated model inference with closed-loop robot control and optimized onboard inference for real-time operation.",
          ],
        },
        {
          title: '<a href="https://github.com/CoderKai9001/ConstructionSiteMonitoringAndroid">Construction Site Safety Monitoring</a>',
          highlights: [
            "Fine-tuned YOLOv11 for edge-based detection of personal protective equipment compliance.",
            "Developed a monitoring dashboard for worker density and automated hazard notifications.",
          ],
        },
        {
          title: "Ray Tracer in C++",
          dates: "2024",
          summary:
            "Implemented a ray-tracing pipeline featuring analytical ray-object intersections, lighting, shading, and shadows, with OpenGL-based rendering.",
        },
      ],
    },
    {
      title: "Technical Skills",
      skills: [
        { name: "Programming", items: "Python, C++, Bash" },
        { name: "Machine Learning", items: "PyTorch, deep learning, transformers, computer vision" },
        { name: "Robotics", items: "ROS, visual navigation, motion planning, visual servoing" },
        { name: "3D Vision", items: "Multi-view geometry, visual place recognition, Gaussian splatting" },
        { name: "Tools", items: "Linux, Git, Docker, OpenGL" },
      ],
    },
  ],
};
