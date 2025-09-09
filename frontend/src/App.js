import React, { useState, useEffect } from 'react';
import Education from './Education';
import Experience from './Experience';
import Project from './Project';
import Skill from './Skill';
import Certification from './Certification';
import ContactInfo from './ContactInfo';
import logo from './logo.svg';
import './App.css';
import $ from 'jquery';

let education_data = [];
let experience_data = [];
let project_data = [];
let skill_data = [];
let certification_data = [];
let contact_info_data = [];
let selected_section = null;
let modal = null;

// Define the base URL for the Server API (Modify after server deployment)
const link = "http://localhost:5000";

function Validate_Information() {
  if (selected_section.innerText === "Education") {
    if (document.getElementById("add_school_name").value === "" ||
        document.getElementById("add_school_department").value === "" ||
        document.getElementById("add_school_address").value === "" ||
        document.getElementById("add_school_degree").value === "" ||
        document.getElementById("add_school_major").value === "" ||
        document.getElementById("add_school_start_date").value === "" ||
        document.getElementById("add_school_end_date").value === "" ||
        document.getElementById("add_school_gpa").value === "") {
      alert("Please fill in all fields for Education.");
      return false;
    } else {
      return true;
    }
  } else if (selected_section.innerText === "Experiences") {
    if (document.getElementById("add_company_name").value === "" ||
        document.getElementById("add_job_title").value === "" ||
        document.getElementById("add_job_start_date").value === "" ||
        document.getElementById("add_job_end_date").value === "" ||
        document.getElementById("experience_description").value === "") {
      alert("Please fill in all fields for Experience.");
      return false;
    } else {
      return true;
    }
  } else if (selected_section.innerText === "Projects") {
    if (document.getElementById("add_project_title").value === "" ||
        document.getElementById("add_project_description").value === "" ||
        document.getElementById("add_project_start_date").value === "" ||
        document.getElementById("add_project_end_date").value === "") {
      alert("Please fill in all fields for Project.");
      return false;
    } else {
      return true;
    }
  } else if (selected_section.innerText === "Skills") {
    if (document.getElementById("add_skill_name").value === "" ||
        document.getElementById("add_skill_proficiency").value === "") {
      alert("Please fill in all fields for Skill.");
      return false;
    } else {
      return true;
    }
  } else if (selected_section.innerText === "Certifications") {
    if (document.getElementById("add_certification_name").value === "" ||
        document.getElementById("add_certification_org").value === "" ||
        document.getElementById("add_issue_date").value === "" ||
        document.getElementById("add_expiration_date").value === "") {
      alert("Please fill in all fields for Certification.");
      return false;
    } else {
      return true;
    }
  } else if (selected_section.innerText === "Contact Information") {
    if (document.getElementById("add_email").value === "" ||
        document.getElementById("add_phone_number").value === "" ||
        document.getElementById("add_linked_in").value === "" ||
        document.getElementById("add_github").value === "" ||
        document.getElementById("add_website").value === "") {
      alert("Please fill in all fields for Contact Information.");
      return false;
    } else {
      return true;
    }
  }
  return true; // Default case if no specific section is selected
}

function Add_Information() {
  if (!Validate_Information()) {
    return;
  }

  if (selected_section.innerText === "Education") {
    $.ajax({
      url: link + '/add_education',
      type: 'POST',
      contentType: 'application/json',
      data: JSON.stringify({
        "school_name": document.getElementById("add_school_name").value,
        "department": document.getElementById("add_school_department").value,
        "address": document.getElementById("add_school_address").value,
        "degree": document.getElementById("add_school_degree").value,
        "major": document.getElementById("add_school_major").value,
        "start_date": document.getElementById("add_school_start_date").value,
        "end_date": document.getElementById("add_school_end_date").value,
        "gpa": document.getElementById("add_school_gpa").value
      }),
      success: function(response) {
        console.log("Education ID:", response["id"]);
        document.getElementById("add_school_name").value = "";
        document.getElementById("add_school_department").value = "";
        document.getElementById("add_school_address").value = "";
        document.getElementById("add_school_degree").value = "";
        document.getElementById("add_school_major").value = "";
        document.getElementById("add_school_start_date").value = "";
        document.getElementById("add_school_end_date").value = "";
        document.getElementById("add_school_gpa").value = "";
        document.getElementById("add_education_modal").close();
        alert("Education information added successfully!");
      }
    });
  } else if (selected_section.innerText === "Experiences") {
    $.ajax({
      url: link + '/add_experience',
      type: 'POST',
      data: {
        company_name: document.getElementById("add_company_name").value,
        job_title: document.getElementById("add_job_title").value,
        start_date: document.getElementById("add_job_start_date").value,
        end_date: document.getElementById("add_job_end_date").value,
        description: document.getElementById("experience_description").value
      },
      success: function(response) {
        document.getElementById("add_company_name").value = "";
        document.getElementById("add_job_title").value = "";
        document.getElementById("add_job_start_date").value = "";
        document.getElementById("add_job_end_date").value = "";
        document.getElementById("experience_description").value = "";
        document.getElementById("add_experience_modal").close();
        alert("Experience information added successfully!");
      }
    });
  } else if (selected_section.innerText === "Projects") {
    $.ajax({
      url: link + '/add_project',
      type: 'POST',
      data: {
        title: document.getElementById("add_project_title").value,
        description: document.getElementById("add_project_description").value,
        start_date: document.getElementById("add_project_start_date").value,
        end_date: document.getElementById("add_project_end_date").value
      },
      success: function(response) {
        document.getElementById("add_project_title").value = "";
        document.getElementById("add_project_description").value = "";
        document.getElementById("add_project_start_date").value = "";
        document.getElementById("add_project_end_date").value = "";
        document.getElementById("add_project_modal").close();
        alert("Project information added successfully!");
      }
    });
  } else if (selected_section.innerText === "Skills") {
    $.ajax({
      url: link + '/add_skill',
      type: 'POST',
      data: {
        name: document.getElementById("add_skill_name").value,
        proficiency: document.getElementById("add_skill_proficiency").value
      },
      success: function(response) {
        document.getElementById("add_skill_name").value = "";
        document.getElementById("add_skill_proficiency").value = "";
        document.getElementById("add_skill_modal").close();
        alert("Skill information added successfully!");
      }
    });
  } else if (selected_section.innerText === "Certifications") {
    $.ajax({
      url: link + '/add_certification',
      type: 'POST',
      data: {
        name: document.getElementById("add_certification_name").value,
        issuing_organization: document.getElementById("add_certification_org").value,
        issue_date: document.getElementById("add_issue_date").value,
        expiration_date: document.getElementById("add_expiration_date").value
      },
      success: function(response) {
        document.getElementById("add_certification_name").value = "";
        document.getElementById("add_certification_org").value = "";
        document.getElementById("add_issue_date").value = "";
        document.getElementById("add_expiration_date").value = "";
        document.getElementById("add_certification_modal").close();
        alert("Certification information added successfully!");
      }
    });
  } else if (selected_section.innerText === "Contact Information") {
    $.ajax({
      url: link + '/add_contact_info',
      type: 'POST',
      data: {
        email: document.getElementById("add_email").value,
        phone: document.getElementById("add_phone_number").value,
        linked_in: document.getElementById("add_linked_in").value,
        github: document.getElementById("add_github").value,
        website: document.getElementById("add_website").value
      },
      success: function(response) {
        document.getElementById("add_email").value = "";
        document.getElementById("add_phone_number").value = "";
        document.getElementById("add_linked_in").value = "";
        document.getElementById("add_github").value = "";
        document.getElementById("add_website").value = "";
        document.getElementById("add_contact_info_modal").close();
        alert("Contact information added successfully!");
      }
    });
  }
}

function App() {
  const [currentBody, setCurrentBody] = useState(
    <div className="info">
      <h2>Loading...</h2>
    </div>
  );
  const [currentButton, setCurrentButton] = useState(null);

  const onAdd = () => {
    if (selected_section.innerText === "Education") {
      document.getElementById("add_education_modal").showModal();
      document.getElementById("confirm_add_education").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_education").onclick = () => {
        document.getElementById("add_school_name").value = "";
        document.getElementById("add_school_department").value = "";
        document.getElementById("add_school_address").value = "";
        document.getElementById("add_school_degree").value = "";
        document.getElementById("add_school_major").value = "";
        document.getElementById("add_school_start_date").value = "";
        document.getElementById("add_school_end_date").value = "";
        document.getElementById("add_school_gpa").value = "";
        document.getElementById("add_education_modal").close();
      };
    } else if (selected_section.innerText === "Experiences") {
      document.getElementById("add_experience_modal").showModal();
      document.getElementById("confirm_add_experience").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_experience").onclick = () => {
        document.getElementById("add_company_name").value = "";
        document.getElementById("add_job_title").value = "";
        document.getElementById("add_job_start_date").value = "";
        document.getElementById("add_job_end_date").value = "";
        document.getElementById("experience_description").value = "";
        document.getElementById("add_experience_modal").close();
      };
    } else if (selected_section.innerText === "Projects") {
      document.getElementById("add_project_modal").showModal();
      document.getElementById("confirm_add_project").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_project").onclick = () => {
        document.getElementById("add_project_title").value = "";
        document.getElementById("add_project_description").value = "";
        document.getElementById("add_project_start_date").value = "";
        document.getElementById("add_project_end_date").value = "";
        document.getElementById("add_project_modal").close();
      };
    } else if (selected_section.innerText === "Skills") {
      document.getElementById("add_skill_modal").showModal();
      document.getElementById("confirm_add_skill").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_skill").onclick = () => {
        document.getElementById("add_skill_name").value = "";
        document.getElementById("add_skill_proficiency").value = "";
        document.getElementById("add_skill_modal").close();
      }
    } else if (selected_section.innerText === "Certifications") {
      document.getElementById("add_certification_modal").showModal();
      document.getElementById("confirm_add_certification").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_certification").onclick = () => {
        document.getElementById("add_certification_name").value = "";
        document.getElementById("add_certification_org").value = "";
        document.getElementById("add_issue_date").value = "";
        document.getElementById("add_expiration_date").value = "";
        document.getElementById("add_certification_modal").close();
      }
    } else if (selected_section.innerText === "Contact Information") {
      document.getElementById("add_contact_info_modal").showModal();
      document.getElementById("confirm_add_contact_info").onclick = () => {
        Add_Information();
      };
      document.getElementById("cancel_contact_info").onclick = () => {
        document.getElementById("add_email").value = "";
        document.getElementById("add_phone_number").value = "";
        document.getElementById("add_linked_in").value = "";
        document.getElementById("add_github").value = "";
        document.getElementById("add_website").value = "";
        document.getElementById("add_contact_info_modal").close();
      }
    }
  };

  const select_section = (event) => {
    if (event.target === selected_section) {
      return;
    }
    const section = event.target.innerText.toLowerCase();

    if (section === "education") {
      let education_elements = [];

      if (education_data.length > 0) {
        for (let i = 0; i < education_data.length; i++) {
          const current_education = education_data[i];

          education_elements.push(
            <Education 
              department={current_education["department"]}
              address={current_education["address"]}
              degree={current_education["degree"]}
              major={current_education["major"]}
              start_date={current_education["start_date"]}
              end_date={current_education["end_date"]}
              gpa={current_education["gpa"]}
              school_name={current_education["school_name"]}
            />
          );
        }
      } else {
        education_elements.push(
          <div className="education">
            <h2>Education</h2>
            <p>No education data available. Please add your education details.</p>
          </div>
        );
      }

      setCurrentBody(education_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Education</button>);
    } else if (section === "experiences") {
      let experience_elements = [];

      if (experience_data.length > 0) {
        for (let i = 0; i < experience_data.length; i++) {
          const current_experience = experience_data[i];

          experience_elements.push(
            <Experience 
              company_name={current_experience["company_name"]}
              job_title={current_experience["job_title"]}
              start_date={current_experience["start_date"]}
              end_date={current_experience["end_date"]}
              description={current_experience["description"]}
            />
          );
        }
      } else {
        experience_elements.push(
          <div className="experiences">
            <h2>Experiences</h2>
            <p>No experience data available. Please add your experiences.</p>
          </div>
        );
      }

      setCurrentBody(experience_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Experience</button>);
    } else if (section === "projects") {
      let project_elements = [];

      if (project_data.length > 0) {
        for (let i = 0; i < project_data.length; i++) {
          const current_project = project_data[i];

          project_elements.push(
            <Project 
              title={current_project["title"]}
              description={current_project["description"]}
              start_date={current_project["start_date"]}
              end_date={current_project["end_date"]}
            />
          );
        }
      } else {
        project_elements.push(
          <div className="projects">
            <h2>Projects</h2>
            <p>No project data available. Please add your projects.</p>
          </div>
        );
      }

      setCurrentBody(project_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Project</button>);
    } else if (section === "skills") {
      let skill_elements = [];

      if (skill_data.length > 0) {
        for (let i = 0; i < skill_data.length; i++) {
          const current_skill = skill_data[i];

          skill_elements.push(
            <Skill 
              name={current_skill["name"]}
              proficiency={current_skill["proficiency"]}
            />
          );
        }
      } else {
        skill_elements.push(
          <div className="skills">
            <h2>Skills</h2>
            <p>No skills data available. Please add your skills.</p>
          </div>
        );
      }

      setCurrentBody(skill_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Skill</button>);
    } else if (section === "certifications") {
      let certification_elements = [];

      if (certification_data.length > 0) {
        for (let i = 0; i < certification_data.length; i++) {
          const current_certification = certification_data[i];

          certification_elements.push(
            <Certification 
              name={current_certification["name"]}
              issuing_organization={current_certification["issuing_organization"]}
              issue_date={current_certification["issue_date"]}
              expiration_date={current_certification["expiration_date"]}
            />
          );
        }
      } else {
        certification_elements.push(
          <div className="certifications">
            <h2>Certifications</h2>
            <p>No certifications data available. Please add your certifications.</p>
          </div>
        );
      }

      setCurrentBody(certification_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Certification</button>);
    } else if (section === "contact information") {
      let contact_info_elements = [];

      if (contact_info_data.length > 0) {
        for (let i = 0; i < contact_info_data.length; i++) {
          const current_contact_info = contact_info_data[i];

          contact_info_elements.push(
            <ContactInfo 
              email={current_contact_info["email"]}
              phone={current_contact_info["phone"]}
              address={current_contact_info["address"]}
            />
          );
        }
      } else {
        contact_info_elements.push(
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>No contact information available. Please add your contact details.</p>
          </div>
        );
      }

      setCurrentBody(contact_info_elements);
      setCurrentButton(<button className="add-button" onClick={onAdd}>+ Add Contact Information</button>);
    }

    if (selected_section) {
      selected_section.style.color = "black";
    }

    selected_section = event.target;
    selected_section.style.color = "#4a90e2";
  }
  
  useEffect(() => {
    $.when(
      $.ajax({
        url: link + '/get_education',
        type: 'GET',
      }),
      $.ajax({
        url: link + '/get_experiences',
        type: 'GET',
      }),
      $.ajax({
        url: link + '/get_projects',
        type: 'GET',
      }),
      $.ajax({
        url: link + '/get_skills',
        type: 'GET',
      }),
      $.ajax({
        url: link + '/get_certifications',
        type: 'GET',
      }),
      $.ajax({
        url: link + '/get_contact_info',
        type: 'GET',
      })
    ).done((educationData, experienceData, projectData, skillData, certificationData, contactInfoData) => {
      // Process and display the data as needed
      education_data = educationData[0];
      experience_data = experienceData[0];
      project_data = projectData[0];
      skill_data = skillData[0];
      certification_data = certificationData[0];
      contact_info_data = contactInfoData[0];
      setCurrentBody(
        <div class="info">
          <h2>Welcome to your Resume Portal!</h2>
          <p>Here you can manage your resume data, including education, experiences, projects, skills, certifications, and contact information.</p>
          <p>Use the navigation bar to explore different sections.</p>
          <p>Click on any section to view or edit your information.</p>
        </div>
      );
    }).fail(function (err) {
      console.error("Error retrieving data:", err);
    })
  }, []);

  return (
    <div className="contents">
      <h1 className="header">Resume Portal</h1>
      <nav className="nav-bar">
        <strong onClick={select_section}>Education</strong>
        <strong onClick={select_section}>Experiences</strong>
        <strong onClick={select_section}>Projects</strong>
        <strong onClick={select_section}>Skills</strong>
        <strong onClick={select_section}>Certifications</strong>
        <strong onClick={select_section}>Contact Information</strong>
      </nav>

      {currentBody}
      {currentButton}
    </div>
  );
}

export default App;
