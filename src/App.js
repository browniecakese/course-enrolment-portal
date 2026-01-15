import React, { useState } from 'react';
import './index.css';

// Sample data for diplomas and modules
const diplomasData = [
  {
    id: 'dit',
    name: 'Diploma in Information Technology',
    description: `Shape the digital landscape with the Diploma in Information Technology, a comprehensive programme that equips you with in-demand skills in software development, IT solutions management and business transformation. With specialised majors aligned to industry demands, you'll be well-prepared for a wide range of roles in software development and IT project management.`,
    modules: [
      { id: 'c218', name: 'C218 UI/UX Design for Apps', description: 'Students will be equipped with knowledge in User Experience (UX) design in areas such as requirement gathering, creating and analysis of the User Interfaces (UI) in this module. Students will also gain the skills to offer users an intuitive and responsive experience as they design UI for software platforms on both web and mobile devices. Through this module, students will also learn how to create interactive prototypes using prototyping tools.' },
      { id: 'c339', name: 'C339 Software Testing and Analytics', description: 'This module focuses on the post-development phase of application development, introducing students to key software testing strategies that ensure application quality, reliability, and user satisfaction. Learners will gain hands-on experience in conducting targeted group deployments to support user acceptance testing, as well as managing bug reporting and tracking processes effectively. The module also explores the use of analytics to monitor application performance after deployment and to inform enhancement planning and feature development. In addition, students will be introduced to AI-assisted tools and techniques that support testing, bug detection, and analytics, enhancing both efficiency and data-driven decision-making.' },
      { id: 'c346', name: 'C346 Mobile App Development', description: 'This module equips students with the foundational knowledge and practical skills to design and develop mobile applications. Learners will build intuitive, responsive user interfaces and implement core application logic that integrates data management and device capabilities such as location services and notifications. They will also learn to connect mobile applications to external services through APIs and manage background tasks effectively. The module introduces AI-assisted tools and techniques to enhance mobile app design, coding, and testing, enabling students to create efficient, user-centred, and future-ready mobile solutions.' }
    ]
  },
  {
    id: 'dcdf',
    name: 'Diploma in Cybersecurity & Digital Forensics',
    description: 'Master the art of cyber defence and respond to cybersecurity threats. You will also navigate the complexities of cybersecurity governance and implement practices of governance to help organisations stay ahead of regulatory demands and protect sensitive information. Learn to integrate security into the software development process, ensuring robust and resilient applications.',
    modules: [
      { id: 'c235', name: 'C235 IT Security and Management', description: 'This module addresses the best practices of the development and management of effective security systems with coverage on information, personnel, physical security, and risk analysis for information protection. It provides a broad overview of the principles and elements of information technology security. It covers the basic principles of the CIA model – Confidentiality, Integrity and Availability. Topics covered include IT security threats, security techniques, security services, and system security features. Students will also be introduced to the different information security standards available in the IT industry such as ISO 27001 that implements a security framework for organisations.' },
      { id: 'c331', name: 'C331 Digital Security and Forensics', description: 'Digital Security includes learning the elements of IT security from a digital forensics perspective. It covers areas like Cryptography, Steganography, Intrusion Detection, and Malware where a forensics investigator should be familiar with in retrieving evidence from a digital media. Digital Forensics includes learning the principles and concepts of digital forensics investigation. It provides an understanding of the factors involve in retrieving digital information that is relevant to appropriate legal computer laws and will help students develop a methodical approach to implement the procedures in place.' },
      { id: 'c374', name: 'C374 Ethical Hacking', description: 'This module introduces students to the fundamentals of penetration testing through a practical approach. Students will learn and practise the five different stages of penetration testing consisting of reconnaissance, scanning, gaining access, maintaining access, and documenting. They will learn how to use various penetration testing tools to collect important network information, perform vulnerabilities scans on computing and network systems, gaining access to systems, and generate penetration test reports. Mobile device penetration techniques will also be covered in this module. These topics will give students a comprehensive view on the job scope of penetration testers.' }
    ]
  },
  {
    id: 'daaa',
    name: 'Diploma in Applied AI & Analytics',
    description: 'Unleash the power of data. This course bridges raw information and transformative solutions. You will gain expertise in extracting meaning from chaos and building AI systems that revolutionise how organisations operate.',
    modules: [
      { id: 'c387', name: 'C387 Machine Learning for Predictive Analytics', description: 'This module equips students with advanced knowledge and practical skills in data mining and machine learning, with emphasis on supervised and unsupervised algorithms for predictive modelling. It covers techniques in data preparation, exploratory data analysis, visualisation, and model development to extract meaningful and actionable insights. Students will gain hands-on experience in applying machine learning algorithms to build, optimise, and deploy predictive models for real-world business applications, strengthening their ability to translate data-driven insights into informed decision-making.' },
      { id: 'c245', name: 'C245 Data Analytics with GenAI', description: 'This module introduces students to the capabilities of Data Analytics and Generative AI (GenAI), equipping them with foundational skills to uncover insights, create impactful data visualisations, and support informed business decision-making. Students will explore how GenAI enhances data analysis, generates meaningful insights, and strengthens strategic decision-making across organisational contexts. Through practical, hands-on activities, they will develop competencies in data storytelling, dashboard creation, and visualisation design, learning to communicate complex data clearly and effectively. By the end of this module, students will be able to apply AI-driven analytics to address real-world business challenges, preparing them to thrive in a data-driven future.' },
      { id: 'c230', name: 'C230 Data Wrangling and Automation', description: 'This module equips students with the essential knowledge and practical skills in data management and automation, preparing them for careers in an increasingly data-driven world. Through practical, hands-on activities, students will learn the core principles of data management and acquire the ability to design and build automated pipelines that streamline data collection, storage, cleaning, enhancement, and optimisation for analytics, visualisation, and AI applications. In addition, the module introduces business process automation, allowing students to gain experience with both attended and unattended bots to improve the effectiveness and productivity of organisational processes.' }
    ]
  }
];

// Navbar Component
function Navbar({ onNavigate, onSearch, searchQuery }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="nav-links">
          <button onClick={() => onNavigate('home')} className="nav-button">
            Home
          </button>
          <button onClick={() => onNavigate('diplomas')} className="nav-button">
            Diplomas
          </button>
          <button onClick={() => onNavigate('register')} className="nav-button register-btn">
            Register
          </button>
        </div>
        <input
          type="text"
          placeholder="Search diplomas..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          className="search-input"
        />
      </div>
    </nav>
  );
}

// HomePage Component
function HomePage({ onNavigate }) {
  return (
    <div className="page home-page">
      <h1>Republic Polytechnic</h1>
      <h2>School of Infocomm</h2>
      <p>Explore our diplomas and register your interest in courses</p>
      <button onClick={() => onNavigate('diplomas')} className="btn btn-primary">
        View Diplomas
      </button>
    </div>
  );
}

// DiplomaList Component
function DiplomaList({ onNavigate, searchQuery }) {
  const [filteredDiplomas, setFilteredDiplomas] = useState(diplomasData);

  React.useEffect(() => {
    const filtered = diplomasData.filter(diploma =>
      diploma.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      diploma.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredDiplomas(filtered);
  }, [searchQuery]);

  return (
    <div className="page">
      <div className="container">
        <h1>Available Diplomas</h1>
        
        {searchQuery && (
          <p className="search-results">
            Found {filteredDiplomas.length} diploma{filteredDiplomas.length !== 1 ? 's' : ''}
          </p>
        )}

        {filteredDiplomas.length > 0 ? (
          <div className="diploma-grid">
            {filteredDiplomas.map(diploma => (
              <div key={diploma.id} className="card diploma-card" onClick={() => onNavigate('modules', diploma.id)}>
                <h2>{diploma.name}</h2>
                <p>{diploma.description}</p>
                <span className="link-text">View Modules →</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-results">No diplomas found matching "{searchQuery}"</p>
        )}
      </div>
    </div>
  );
}

// ModuleList Component
function ModuleList({ diplomaId, onNavigate }) {
  const diploma = diplomasData.find(d => d.id === diplomaId);

  if (!diploma) {
    return <div className="page">Diploma not found</div>;
  }

  return (
    <div className="page">
      <div className="container">
        <h1>{diploma.name}</h1>
        <p className="subtitle">{diploma.description}</p>
        
        <h2>Modules</h2>
        <div className="module-grid">
          {diploma.modules.map(module => (
            <div key={module.id} className="card module-card">
              <h3>{module.name}</h3>
              <button onClick={() => onNavigate('moduleDetail', diplomaId, module.id)} className="link-button">
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ModuleDetail Component
function ModuleDetail({ diplomaId, moduleId, onNavigate }) {
  const diploma = diplomasData.find(d => d.id === diplomaId);
  const module = diploma?.modules.find(m => m.id === moduleId);

  if (!module) {
    return <div className="page">Module not found</div>;
  }

  return (
    <div className="page">
      <div className="container-small">
        <button onClick={() => onNavigate('modules', diplomaId)} className="back-button">
          ← Go Back
        </button>
        
        <div className="card detail-card">
          <h1>{module.name}</h1>
          <p>{module.description}</p>
        </div>
      </div>
    </div>
  );
}

// RegistrationForm Component
function RegistrationForm({ onNavigate, preselectedData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    diploma: preselectedData?.diploma || '',
    module: preselectedData?.module || ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page">
        <div className="container-small">
          <div className="card success-card">
            <div className="success-icon">✓</div>
            <h2>Registration Successful!</h2>
            <p>Thank you, {formData.name}! We'll contact you at {formData.email} soon.</p>
            <button onClick={() => onNavigate('diplomas')} className="btn btn-primary">
              Back to Diplomas
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container-small">
        <div className="card form-card">
          <h1>Register Your Interest</h1>
          
          <div className="form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label>Diploma</label>
              <select
                name="diploma"
                value={formData.diploma}
                onChange={handleChange}
                required
              >
                <option value="">Select a diploma</option>
                {diplomasData.map(diploma => (
                  <option key={diploma.id} value={diploma.name}>
                    {diploma.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Module of Interest</label>
              <input
                type="text"
                name="module"
                value={formData.module}
                onChange={handleChange}
                required
                placeholder="Enter module name"
              />
            </div>

            <button onClick={handleSubmit} className="btn btn-success">
              Submit Registration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDiploma, setSelectedDiploma] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const [registrationData, setRegistrationData] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page, diplomaId = null, moduleId = null, data = null) => {
    setCurrentPage(page);
    setSelectedDiploma(diplomaId);
    setSelectedModule(moduleId);
    setRegistrationData(data);
    if (page !== 'diplomas') {
      setSearchQuery('');
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query && currentPage !== 'diplomas') {
      setCurrentPage('diplomas');
    }
  };

  return (
    <div className="app">
      <Navbar onNavigate={handleNavigate} onSearch={handleSearch} searchQuery={searchQuery} />
      
      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'diplomas' && <DiplomaList onNavigate={handleNavigate} searchQuery={searchQuery} />}
      {currentPage === 'modules' && <ModuleList diplomaId={selectedDiploma} onNavigate={handleNavigate} />}
      {currentPage === 'moduleDetail' && <ModuleDetail diplomaId={selectedDiploma} moduleId={selectedModule} onNavigate={handleNavigate} />}
      {currentPage === 'register' && <RegistrationForm onNavigate={handleNavigate} preselectedData={registrationData} />}
    </div>
  );
}

export default App;