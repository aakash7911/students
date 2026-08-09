const pdfData = [
    // Web Development
    { title: "Introduction to HTML CSS", file: "C_1_Introduction_to_HTML_CSS.pdf", category: "Web Development" },
    { title: "HTML Elements and Forms", file: "C_2_HTML_Elements_and_Forms.pdf", category: "Web Development" },
    { title: "CSS Basics and Styling", file: "C_3_CSS_Basics_and_Styling.pdf", category: "Web Development" },
    { title: "Responsive Design and Advanced CSS", file: "C_4_Responsive_Design_and_Advanced_CSS.pdf", category: "Web Development" },
    { title: "Introduction to Web Deployment", file: "C_5_Introduction_to_Web_Deployment.pdf", category: "Web Development" },

    // C Programming
    { title: "Introduction to C Programming", file: "C_1_Introduction_to_C_Programming.pdf", category: "C Programming" },
    { title: "Constants Variables Data Types Operators Expressions", file: "C_2_Constants_Variables_Data_Types_Operators_Expressions (1).pdf", category: "C Programming" },
    { title: "Control Structures in C", file: "C_3_Control_Structures_in_C.pdf", category: "C Programming" },
    { title: "Arrays and Strings", file: "C_4_Arrays_and_Strings.pdf", category: "C Programming" },
    { title: "User Defined Functions Structure and Unions", file: "C_5_User_Defined_Functions_Structure_and_Unions.pdf", category: "C Programming" },
    { title: "Pointers Dynamic Memory Allocation File Management", file: "C_6_Pointers_Dynamic_Memory_Allocation_File_Management.pdf", category: "C Programming" },

    // Prompt Engineering & AI
    { title: "Introduction to LLM and Prompt Engineering", file: "C1_Introduction_to_LLM_and_Prompt_Engineering.pdf", category: "Prompt Engineering & AI" },
    { title: "Fundamentals of Prompt Writing", file: "C2_Fundamentals_of_Prompt_Writing.pdf", category: "Prompt Engineering & AI" },
    { title: "Prompt Engineering Techniques", file: "C3_Prompt_Engineering_Techniques.pdf", category: "Prompt Engineering & AI" },
    { title: "Advanced Prompt Engineering Techniques", file: "C4_Advanced_Prompt_Engineering_Techniques.pdf", category: "Prompt Engineering & AI" },
    { title: "AI Productivity Tools and Multimodal Prompting", file: "C5_AI_Productivity_Tools_and_Multimodal_Prompting.pdf", category: "Prompt Engineering & AI" },
    { title: "Mini Project and Project Demonstration", file: "C6_Mini_Project_and_Project_Demonstration.pdf", category: "Prompt Engineering & AI" },

    // Communication Skills & English
    { title: "Parts of Speech and Punctuation", file: "C1_Parts_of_Speech_and_Punctuation.pdf", category: "Communication Skills" },
    { title: "Tenses", file: "C2_Tenses (2).pdf", category: "Communication Skills" },
    { title: "Phrases Clauses and Sentence Types", file: "C3_Phrases_Clauses_and_Sentence_Types (1).pdf", category: "Communication Skills" },
    { title: "Picture Perception", file: "C4_Picture_Perception.pdf", category: "Communication Skills" },
    { title: "Paragraph Development", file: "C5_Paragraph_Development.pdf", category: "Communication Skills" },
    { title: "Meeting and Greeting", file: "C6_Meeting_and_Greeting.pdf", category: "Communication Skills" },
    { title: "Reading Comprehension", file: "C7_Reading_Comprehension.pdf", category: "Communication Skills" },
    { title: "Listening Comprehension", file: "C8_Listening_Comprehension.pdf", category: "Communication Skills" },
    { title: "Extempore Speech", file: "C9_Extempore_Speech.pdf", category: "Communication Skills" },

    // Mathematics
    { title: "Application of Functions of One Variable", file: "C1_Application_of_Functions_of_One_Variable.pdf", category: "Mathematics" },
    { title: "Multivariate Calculus", file: "C2_Multivariate_Calculus.pdf", category: "Mathematics" },
    { title: "Multiple Integration", file: "C3_Multiple_Integration.pdf", category: "Mathematics" },
    { title: "Vector Calculus", file: "C4_Vector_Calculus.pdf", category: "Mathematics" },

    // Electrical & Physics
    { title: "DC Circuits", file: "C1_DC_Circuits.pdf", category: "Electrical & Physics" },
    { title: "AC Circuits", file: "C2_AC_Circuits.pdf", category: "Electrical & Physics" },
    { title: "Diodes and Transistors", file: "C3_Diodes_and_Transistors.pdf", category: "Electrical & Physics" },
    { title: "Voltage Regulators and Transducers", file: "C4_Voltage_Regulators_and_Transducers.pdf", category: "Electrical & Physics" },

    // Activities & Goal Setting
    { title: "Activities in Mathematics", file: "C1_Activities_in_Mathematics.pdf", category: "Activities" },
    { title: "Activities in Communication Skills", file: "C2_Activities_in_Communication_Skills.pdf", category: "Activities" },
    { title: "Activities in Computer Science", file: "C3_Activities_in_Computer_Science.pdf", category: "Activities" },
    { title: "Activities in Physics", file: "C4_Activities_in_Physics.pdf", category: "Activities" },
    { title: "Goal Setting and Tracking", file: "C10_Goal_Setting_and_Tracking.pdf", category: "Activities" }
];

const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`;

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('pdf-grid');
    const filtersContainer = document.getElementById('filters');
    
    // Extract unique categories
    const categories = ["All", ...new Set(pdfData.map(pdf => pdf.category))];

    // Render filters
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${category === 'All' ? 'active' : ''}`;
        btn.textContent = category;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPDFs(category);
        });
        filtersContainer.appendChild(btn);
    });

    // Render PDFs
    function renderPDFs(filter = "All") {
        grid.innerHTML = '';
        const filteredData = filter === "All" ? pdfData : pdfData.filter(p => p.category === filter);
        
        filteredData.forEach((pdf, index) => {
            const card = document.createElement('div');
            card.className = 'pdf-card';
            
            // Add slight animation delay for cascaded entrance
            card.style.animationDelay = `${index * 0.05}s`;

            // For mobile view it's safer to use Google Docs Viewer, or fallback to standard target="_blank".
            // Since these are local files currently, we'll use standard target="_blank" and download.
            card.innerHTML = `
                <div class="pdf-icon">
                    ${svgIcon}
                </div>
                <div class="pdf-category">${pdf.category}</div>
                <h3 class="pdf-title">${pdf.title}</h3>
                <div class="pdf-actions">
                    <a href="${pdf.file}" target="_blank" class="action-btn view-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg> View
                    </a>
                    <a href="${pdf.file}" download class="action-btn download-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg> Download
                    </a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Initial render
    renderPDFs();

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});
