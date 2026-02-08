export const profileData = {
  name: "Dharaneesh C K V",
  title: "Interested in AI/ML",
  shortTitle: "Biomedical Engineering + AI/ML",
  location: "Virginia Tech, Alexandria, VA",
  bio: "Master’s student at Virginia Tech with a specialization in Computer Science and Applications. Passionate about Artificial Intelligence and Machine Learning, and motivated to work on impactful projects. Open to internship opportunities that allow me to contribute to meaningful AI solutions.",
  shortBio: "Graduate student pursuing M.Eng in Computer Science at Virginia Tech, specializing in AI/ML, federated learning, and healthcare applications.",
  email: "dharaneesh7001@gmail.com",
  phone: "+1 (571)220-8629",
  socials: {
    github: "https://github.com/dharaneesh71",
    linkedin: "https://www.linkedin.com/in/dharaneesh-v-66b4ba289/",
    scholar: "https://scholar.google.com/citations?user=Lu6_ipIAAAAJ&hl=en"
  },
  resume: {
    pdf: "/assets/resume.pdf",
    lastUpdated: "2025-01-01"
  },
  headshot: "/assets/headshot.jpeg",
  featuredProjectIds: ["federated-learning-healthcare", "malware-detection-knn", "drone-intrusion-detection"]
};

export const projectsData = [
     {
    id: "drone-intrusion-detection",
    title: "AI-Powered Real-Time Drone and Network Intrusion Detection",
    summary: "Built a real-time drone detection system using YOLOv8 with ResNet-based CNNs, achieving 90% training accuracy and 85% validation accuracy.",
    year: 2024,
    role: "Developer",
    tech: ["Python", "YOLOv8", "ResNet", "CNN", "OpenCV", "Real-time Detection"],
    impact: ["90% training accuracy", "85% validation accuracy", "35% false positive reduction", "92% precision"],
    github: "https://github.com/dharaneesh71/drone-detection-app",
    thumbnail: "/assets/projects/drone-thumb.png",
    images: ["/assets/projects/drone-1.png"],
    problem: "Unauthorized drone intrusions pose security threats to critical infrastructure, requiring real-time detection and alerting systems with minimal false alarms.",
    solution: "Developed Random Forest-based Network Intrusion Detection System with anomaly detection and automated alerts. Integrated YOLOv8 for visual drone detection with 40% faster incident response through automated notification pipeline.",
    architecture: "/assets/projects/drone-arch.png",
    lessons: ["Real-time video processing optimization", "False positive/negative balance", "Multi-modal detection fusion"],
    featured: true
  },
    
  {
    id: "federated-learning-healthcare",
    title: "Federated Learning Deployment in Healthcare Using Differential Privacy",
    summary: "Built a DPFL-EVIR framework with ε = 1.0, 1.8 ensuring strong privacy while preventing gradient-leakage and inversion attacks.",
    year: 2024,
    role: "Research Assistant",
    tech: ["Python", "PyTorch", "Differential Privacy", "Federated Learning", "DPFL"],
    impact: ["25% improved training efficiency", "2x centralized ANN reduction", "45% less communication cost", "72.85% accuracy"],
    github: "https://github.com/dharaneesh71/federated-learning-healthcare",
    thumbnail: "/assets/projects/federated-thumb.png",
    images: ["/assets/projects/federated-1.png"],
    problem: "Healthcare ML models face privacy risks from gradient leakage and model inversion attacks, making it difficult to train on sensitive patient data while maintaining HIPAA compliance.",
    solution: "Implemented DPFL-EVIR framework combining differential privacy with federated learning. Used ε-differential privacy guarantees and secure aggregation protocols to protect patient data during model training across distributed healthcare institutions.",
    architecture: "/assets/projects/federated-arch.png",
    lessons: ["Privacy-utility tradeoff tuning", "Secure aggregation protocols", "Byzantine-robust federated optimization"],
    featured: true
  },
  {
    id: "malware-detection-knn",
    title: "Malware Detection using K-Nearest Neighbors",
    summary: "Implemented BERT-based feature encoding with K-Nearest Neighbors on the AndroZoo dataset, achieving 95% accuracy in detecting anomalous Android apps.",
    year: 2024,
    role: "Team Lead",
    tech: ["Python", "BERT", "scikit-learn", "K-NN", "Android Security"],
    impact: ["95% detection accuracy", "20% improved efficiency", "5000+ malware samples analyzed"],
    github: "https://github.com/dharaneesh71/Malware_Detection_using_KNN",
    thumbnail: "/assets/projects/malware-thumb.png",
    images: ["/assets/projects/malware-1.png"],
    problem: "Traditional signature-based malware detection fails to identify zero-day and polymorphic Android malware, leading to security vulnerabilities in mobile ecosystems.",
    solution: "Developed ML pipeline using BERT embeddings to encode app behavior patterns, combined with optimized K-NN classifier for real-time anomaly detection. Automated the feature extraction pipeline for scalability.",
    architecture: "/assets/projects/malware-arch.png",
    lessons: ["Feature embedding optimization", "Real-time inference constraints", "Imbalanced dataset handling"],
    featured: true
  },

  {
    id: "samsung-prism-kws",
    title: "Multi-Keyword Spotting System (Samsung Prism Internship)",
    summary: "Developed a Multi-Keyword Spotting (KWS) system using RNNs, reducing false acceptance rate by 22% across test datasets.",
    year: 2023,
    role: "Project Intern",
    tech: ["Python", "RNN", "LSTM", "GRU", "Bi-RNN", "CRNN", "Audio Processing"],
    impact: ["22% reduced false acceptance", "88% validation accuracy", "30% faster inference", "5000+ audio samples"],
    github: "https://github.com/dharaneesh71/Multi-Keyword-Spotting-RNN-from-Audio",
    thumbnail: "/assets/projects/kws-thumb.png",
    images: ["/assets/projects/kws-1.png"],
    problem: "Voice-activated systems suffer from high false acceptance rates with multi-keyword detection, impacting user experience and system reliability.",
    solution: "Built and optimized RNN-based architectures (LSTM, GRU, Bi-RNN, CRNN) achieving up to 88% validation accuracy. Implemented audio augmentation pipeline (noise, pitch, time-shift), expanding dataset from 1,000 to 5,000+ samples.",
    architecture: "/assets/projects/kws-arch.png",
    lessons: ["Audio data augmentation strategies", "RNN architecture selection", "Real-time audio processing"]
  },
];

export const publicationsData = [
  {
    id: "brain-tumor-fl-2024",
    title: "Federated Learning Based Privacy Preserving for Brain Tumor Detection",
    authors: ["Natarajan, H. P. S.", "Dharaneesh, C. K. V.", "Yogharaj, A. R."],
    venue: "2024 IEEE Silchar Subsection Conference (SILCON 2024)",
    publisher: "IEEE",
    year: 2024,
    abstract: "The Federated Learning (FL) collaborative learning method collects local updates from client nodes and generates a global model while maintaining privacy. This approach allows hospitals to collaboratively train models without sharing sensitive patient data. By sharing only weights and model parameters, data privacy is ensured. The proposed system achieves 97% accuracy on benchmark datasets while keeping all medical data confidential.",
    doi: "https://doi.org/10.1109/SILCON63976.2024.10910817",
    link: "https://ieeexplore.ieee.org/abstract/document/10910817",
    bibtex: `@inproceedings{natarajan2024federated,
  title={Federated Learning Based Privacy Preserving for Brain Tumor Detection},
  author={Natarajan, H. P. S. and Dharaneesh, C. K. V. and Yogharaj, A. R.},
  booktitle={2024 IEEE Silchar Subsection Conference (SILCON 2024)},
  year={2024},
  organization={IEEE},
  doi={10.1109/SILCON63976.2024.10910817}
}`,
    tags: ["federated learning", "medical imaging", "privacy preservation", "AI in healthcare"]
  },
  {
    id: "drone-surveillance-2025",
    title: "A Hybrid AI-Based Architecture for Drone Surveillance and Intrusion Control",
    authors: ["Dharaneesh, C. K. V.", "Natarajan, H. P. S.", "Yogharaj, A. R."],
    venue: "2025 International Conference on Next Generation Computing Systems (ICNGCS)",
    publisher: "IEEE",
    year: 2025,
    abstract: "This paper introduces an AI-based real-time drone detection system that integrates YOLOv8 for object detection, ResNet-based CNN for feature extraction, and Random Forest for network intrusion detection. The architecture operates with edge and cloud computing for low latency and adaptability, effectively addressing security concerns in surveillance and logistics environments.",
  Mdoi: "https://doi.org/10.1109/ICNGCS64900.2025.11183175",
    link: "https://ieeexplore.ieee.org/abstract/document/11183175",
    bibtex: `@inproceedings{dharaneesh2025hybrid,
  title={A Hybrid AI-Based Architecture for Drone Surveillance and Intrusion Control},
  author={Dharaneesh, C. K. V. and Natarajan, H. P. S. and Yogharaj, A. R.},
  booktitle={2025 International Conference on Next Generation Computing Systems (ICNGCS)},
  year={2025},
  organization={IEEE},
  doi={10.1109/ICNGCS64900.2025.11183175}
}`,
    tags: ["AI", "drone detection", "intrusion control", "edge computing"]
  },
  {
    id: "fl-differential-privacy-2025",
    title: "Advancements in Federated Learning and Differential Privacy for Medical Data Analysis",
    authors: ["Dharaneesh, C. K. V.", "Natarajan, H. P. S.", "Yogharaj, A. R."],
    venue: "2025 3rd International Conference on Data Science and Information System (ICDSIS)",
    publisher: "IEEE",
    year: 2025,
    abstract: "This study proposes a teacher-student framework employing differential privacy (DP) to safeguard sensitive healthcare data while maintaining model performance. Using the PATE methodology, predictions from teacher models are anonymized before aggregation. Experiments on medical imaging datasets demonstrate that the framework achieves a balance between privacy and utility, with accuracies ranging from 72% to 85%.",
    doi: "https://doi.org/10.1109/ICDSIS65355.2025.11071217",
    link: "https://ieeexplore.ieee.org/abstract/document/11071217",
    bibtex: `@inproceedings{dharaneesh2025advancements,
  title={Advancements in Federated Learning and Differential Privacy for Medical Data Analysis},
  author={Dharaneesh, C. K. V. and Natarajan, H. P. S. and Yogharaj, A. R.},
  booktitle={2025 3rd International Conference on Data Science and Information System (ICDSIS)},
  year={2025},
  organization={IEEE},
  doi={10.1109/ICDSIS65355.2025.11071217}
}`,
    tags: ["federated learning", "differential privacy", "medical data", "AI security"]
  },
  {
    id: "bio-secure-auth-2025",
    title: "Bio Secure Authentication Framework",
    authors: ["Senthil Prabhu, R.", "Dharaneesh, C. K. V.", "Yogharaj, A. R."],
    venue: "2025 International Conference on Electronics, Computing, Communication and Control Technology (ICECCC)",
    publisher: "IEEE",
    year: 2025,
    abstract: "This paper presents a secure Multi-Factor Authentication (MFA) system integrating minutiae-based fingerprint and Viola–Jones facial recognition algorithms for payment applications. Using Firebase as backend and AES-256 encryption with SSL, the system ensures data confidentiality and scalability across Android and iOS platforms while protecting users against phishing and replay attacks.",
    doi: "https://doi.org/10.1109/ICECCC65144.2025.11064011",
    link: "https://ieeexplore.ieee.org/abstract/document/11064011",
    bibtex: `@inproceedings{senthil2025bio,
  title={Bio Secure Authentication Framework},
  author={Senthil Prabhu, R. and Dharaneesh, C. K. V. and Yogharaj, A. R.},
  booktitle={2025 International Conference on Electronics, Computing, Communication and Control Technology (ICECCC)},
  year={2025},
  organization={IEEE},
  doi={10.1109/ICECCC65144.2025.11064011}
}`,
    tags: ["biometric authentication", "cybersecurity", "cryptography", "MFA"]
  },
  {
    id: "roni-trim-defense-2025",
    title: "RONI and TRIM Based Defense Methods for Federated Learning Driven Backdoor Attacks",
    authors: ["Hema Priya Natarajan", "A. R. Yogharaj", "Dharaneesh, C. K. V."],
    venue: "2025 Data Science and Exploration in Artificial Intelligence",
    publisher: "Taylor & Francis",
    year: 2025,
    abstract: "This study addresses backdoor vulnerabilities in federated learning by introducing RONI (Reject on Negative Influence) and TRIM (Two-Round Iterative Matching) defense strategies. The paper analyzes Distributed Backdoor Attacks (DBA) on datasets such as FMNIST, CIFAR, and Loan datasets. Results show TRIM achieves 6.42% lower MSE compared to unpoisoned models, effectively mitigating poisoning attacks while preserving privacy.",
    doi: "https://doi.org/10.1201/9781003587392-56",
    link: "https://www.taylorfrancis.com/chapters/edit/10.1201/9781003587392-56/roni-trim-based-defense-methods-federated-learning-driven-backdoor-attacks-hema-priya-natarajan-yogharaj-dharaneesh",
    bibtex: `@inproceedings{natarajan2025roni,
  title={RONI and TRIM Based Defense Methods for Federated Learning Driven Backdoor Attacks},
  author={Natarajan, Hema Priya and Yogharaj, A. R. and Dharaneesh, C. K. V.},
  booktitle={Data Science and Exploration in Artificial Intelligence},
  year={2025},
  publisher={Taylor \\& Francis},
  doi={10.1201/9781003587392-56}
}`,
    tags: ["federated learning", "AI security", "backdoor attacks", "defense mechanisms"]
  }
];