# ProfilePilot
### AI-Powered Student Portfolio Development and Internship Recommendation Platform

**An IBM Cloud-Based Internship Project**

---

## 1. Project Overview

ProfilePilot is a web-based platform designed to simplify professional portfolio development and internship discovery for students across **all academic streams and disciplines**.

The platform enables students to create structured professional portfolios, showcase their academic achievements, projects, skills, certifications, and practical experience, while identifying relevant internship opportunities based on their qualifications and skill sets.

By integrating portfolio development with skill-based internship recommendations, ProfilePilot aims to bridge the gap between students' existing capabilities and industry requirements.

The application is designed using a scalable architecture and leverages **IBM Cloud** services for application hosting, database management, and document storage.

## 2. Problem Statement

Students often encounter three major challenges when preparing for internship opportunities:

- **Portfolio Development:** Many students lack the technical knowledge or design expertise required to present their academic and professional achievements effectively.
- **Internship Discovery:** Identifying relevant internship opportunities requires considerable manual searching and filtering.
- **Skill Gap Identification:** Students often lack clarity regarding the specific skills and qualifications required for their preferred internship roles.

ProfilePilot addresses these challenges through an integrated platform that combines portfolio creation, internship recommendations, and skill-gap analysis.

## 3. Project Objectives

The primary objectives of ProfilePilot are:

- Develop a guided platform for creating and exporting professional student portfolios.
- Support students from diverse academic backgrounds and educational streams.
- Recommend relevant internship roles based on individual skills and qualifications.
- Calculate transparent skill-compatibility scores for recommended opportunities.
- Identify matched and missing skills for individual internship roles.
- Provide an extensible data model capable of supporting multiple academic disciplines.
- Leverage IBM Cloud infrastructure for application deployment and data management.

## 4. Key Features and Functional Modules

| Module | Description |
|---|---|
| Profile Management | Maintain student information, education, skills, projects, certifications, achievements, and interests. |
| Portfolio Builder | Generate structured portfolios with customisable sections and PDF export functionality. |
| Skill-Matching Engine | Compare student skills against required and preferred internship skills. |
| Internship Recommendations | Display relevant internship roles with compatibility scores and skill comparisons. |
| Skill-Gap Analysis | Identify and prioritise missing skills to highlight areas requiring improvement. |
| Administration | Manage, update, and verify internship roles and their associated skill requirements. |

## 5. Multi-Disciplinary Support

Unlike conventional portfolio platforms primarily focused on technical students, ProfilePilot is designed to accommodate students from different educational backgrounds.

The initial implementation is planned to support the following six academic streams:

| Academic Stream | Example Internship Roles | Relevant Skills |
|---|---|---|
| Engineering and Technology | Software, Design, Site Intern | Python, CAD, Surveying |
| Commerce and Management | Accounts, Marketing, HR Intern | Tally, Excel, Market Research |
| Science | Laboratory, Research Intern | Laboratory Techniques, Data Analysis |
| Arts and Humanities | Content, Policy, Social Work Intern | Writing, Research, Communication |
| Law | Legal Research Intern | Legal Drafting, Case Analysis |
| Design and Media | Graphic Design, Journalism Intern | Figma, Video Editing, Reporting |

The platform adapts its portfolio sections, skill requirements, and internship recommendations according to the student's selected academic stream and field of interest.

## 6. Internship Matching Methodology

The initial version of ProfilePilot implements a **rule-based skill-matching algorithm** to calculate compatibility between student profiles and internship requirements.

### Matching Formula

Match Score = (Required Skill Coverage × 80) + (Preferred Skill Coverage × 20)

Where:

- Required Skill Coverage represents the proportion of required skills possessed by the student.
- Preferred Skill Coverage represents the proportion of preferred skills possessed by the student.

Both coverage values range between 0 and 1.

### Example

Consider an internship requiring four mandatory skills and two preferred skills.

If a student possesses three mandatory skills and one preferred skill:

- Required Skill Coverage = 3/4 = 0.75
- Preferred Skill Coverage = 1/2 = 0.50

Therefore:

Match Score = (0.75 × 80) + (0.50 × 20)

**Final Match Score = 70/100**

The resulting score represents skill coverage against the specified internship requirements. It does not indicate the probability of selection.

If an internship does not specify preferred skills, the required-skill coverage is weighted at 100%.

## 7. Technology Stack

ProfilePilot utilises the following technologies and services:

| Layer | Technology |
|---|---|
| Frontend Development | HTML5, CSS3, JavaScript, Bootstrap |
| Backend Development | Node.js, Express.js |
| API Communication | REST APIs, JSON |
| Cloud Application Hosting | IBM Cloud Code Engine |
| Database Management | IBM Cloudant |
| Document Storage | IBM Cloud Object Storage |
| Container Image Management | IBM Cloud Container Registry |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 8. IBM Cloud Integration and System Architecture

IBM Cloud serves as the primary cloud infrastructure for ProfilePilot.

The proposed architecture integrates multiple IBM Cloud services to provide application hosting, persistent data storage, and document management.

### Cloud Services

**1. IBM Cloud Code Engine**
- Hosts the backend application.
- Executes the Express.js REST API.
- Provides the application environment for backend operations.

**2. IBM Cloudant**
- Stores student profile information.
- Maintains internship role details and skill requirements.
- Uses a JSON document-based database structure.

**3. IBM Cloud Object Storage**
- Stores uploaded documents.
- Maintains generated portfolio exports and associated files.

**4. IBM Cloud Container Registry**
- Manages container images required for application deployment.

### System Workflow

1. Students interact with the application through the web interface.
2. Profile information is submitted to the Express.js REST API.
3. The backend processes the information and stores relevant records in IBM Cloudant.
4. The skill-matching engine compares student profiles with internship requirements.
5. Ranked internship recommendations and skill-gap information are returned to the application.
6. Uploaded documents and generated portfolio files are managed through IBM Cloud Object Storage.

## 9. Data Security and Privacy

Data protection and application security are important considerations in the development of ProfilePilot.

The proposed security measures include:

- Passwords must be stored using secure salted hashing.
- HTTPS must be used for application communication.
- Student portfolios must remain private by default.
- Students should have the ability to delete their stored information.
- IBM Cloud service credentials must be maintained using platform secrets.
- Sensitive credentials and API keys must never be committed to the GitHub repository.

## 10. Implementation Roadmap

| Timeline | Development Activity |
|---|---|
| Weeks 1–2 | Requirement Analysis and Dataset Design |
| Weeks 3–4 | Frontend Development and Responsive Interface |
| Weeks 5–6 | Profile Management and Portfolio Builder |
| Weeks 7–8 | Backend API Development and Matching Engine |
| Week 9 | Multi-Stream Internship Dataset Integration |
| Week 10 | Testing and API Validation using Postman |
| Weeks 11–12 | IBM Cloud Deployment and Documentation |

## 11. Evaluation Criteria

The project will be evaluated based on the following parameters:

- Accuracy of calculated internship compatibility scores.
- Availability of at least five sample internship roles for each of the six academic streams.
- Successful portfolio creation and PDF export.
- Responsive functionality across desktop and mobile browsers.
- Correct API responses, HTTP status codes, and JSON structures.
- Successful integration and deployment using IBM Cloud services.

## 12. Future Scope

The proposed platform provides opportunities for further development and enhancement.

Potential future enhancements include:

- **AI-Powered Resume Parsing:** Extract relevant information and skills from uploaded resumes.
- **Semantic Skill Matching:** Improve internship recommendations by understanding the context of skills and role descriptions.
- **IBM watsonx.ai Integration:** Introduce natural-language understanding for resumes and internship descriptions.
- **Machine Learning Recommendations:** Develop intelligent recommendation models based on student profiles and role requirements.
- **Verified Internship Integration:** Connect with verified internship listing APIs.
- **Personalised Learning Roadmaps:** Suggest learning resources based on identified skill gaps.
- **Recruiter Dashboard:** Introduce a dedicated interface for recruiters to explore student portfolios.

AI-powered resume and role understanding is planned for a later development phase. The initial implementation focuses on rule-based matching.

## 13. Project Information

| Attribute | Details |
|---|---|
| Project Name | ProfilePilot |
| Project Category | Internship Project |
| Project Domain | Web Development, Cloud Computing, AI-Based Recommendations |
| Cloud Platform | IBM Cloud |
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Backend | Node.js, Express.js |
| Database | IBM Cloudant |
| Developer | Shruti Mishra |
| Programme | B.Tech – Computer Science |
| University | Dr. A.P.J. Abdul Kalam Technical University |

## 14. Conclusion

ProfilePilot aims to provide an integrated digital platform that simplifies professional portfolio development and internship discovery for students across diverse academic disciplines.

By combining structured portfolio creation, transparent skill-based matching, and skill-gap analysis with IBM Cloud infrastructure, the project establishes a foundation for a scalable and accessible student career-development platform.

The long-term vision is to make professional opportunities more accessible by helping students understand their capabilities, showcase their work effectively, and identify relevant career-development pathways.

---

**ProfilePilot | Building Professional Profiles. Connecting Skills with Opportunities.**
