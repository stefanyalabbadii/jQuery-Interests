$(document).ready(function () {
    const projectsContainer = $('#projects-container');
    const navbarContainer = $('#navbar-container');
    const projects = [
        {
            name: 'Project 1',
            imageSrc: 'nora.jpg',
            description: 'I decided to create an illustration of myself, as a personal project! I used many different tools and techniques to create the different aspects of the image.',
        },
        {
            name: 'Project 2',
            imageSrc: 'bts.jpg',
            description: 'I’m so excited to share these illustrations! My favorite band is the K-pop group "BTS", and my celebrity crush is Kim Taehyung from "BTS". I decided to practice my illustrating skills and see what I could come up with. I was really committed and motivated to see how detailed I could make them. After completing the first illustration, I realized how much I enjoy doing this sort of thing. A couple of weeks later, I did the second Illustration, and I was so proud of how it came out and since then advanced my skills in illustrating!',
        },
    ];
    $('#login-btn').on('click', function () {
        const username = $('#username').val();
        const password = $('#password').val();

        // Sample login validation 
        if (username === 'nora' && password === 'password') {
            $('#login-container').hide();
            $('#projects-container').show();
            displayProjects(); 
        } else {
            alert('Invalid credentials. Please try again.');
        }
    });

    // Display navigation circles dynamically
    function displayNavigation() {
        navbarContainer.empty(); // Clear existing content

        // Sample navigation images
        const navigationImages = [
            { name: 'Nora', imageSrc: 'nora.jpg' },
            { name: 'Project 2', imageSrc: 'bts.jpg' },
        ];

        // Loop through the images and create navigation circles
        navigationImages.forEach((navImage, index) => {
            const navCircle = $('<div class="nav-circle">');
            const img = $('<img>').attr('src', navImage.imageSrc).attr('alt', navImage.name);
            navCircle.append(img);

            // Add a click event handler to navigate to the corresponding project
            navCircle.on('click', function () {
                // Hide login pop-up
                $('#login-container').hide();
                // Show the projects container
                $('#projects-container').fadeIn();
                // Display the corresponding project dynamically
                displayProject(index);
            });

            navbarContainer.append(navCircle);
        });
    }

    // Display a specific project dynamically
    function displayProject(index) {
        projectsContainer.empty(); 

        // Check if the index is within the valid range of projects
        if (index >= 0 && index < projects.length) {
            const project = projects[index];
            const projectItem = $('<div class="portfolio-item">');
            const img = $('<img>').attr('src', project.imageSrc).attr('alt', project.name);
            const description = $('<div class="description">').text(project.description);

            // Append image and description to the portfolio item
            projectItem.append(img, description);

            // Append the portfolio item to the projects container
            projectsContainer.append(projectItem);
        } else {
            alert('Invalid project index.');
        }
    }

    // Display all projects
    function displayProjects() {
        displayNavigation();

        projectsContainer.empty(); // Clear existing content

        // Loop through the projects array and create portfolio items
        projects.forEach((project, index) => {
            const projectItem = $('<div class="portfolio-item">');
            const img = $('<img>').attr('src', project.imageSrc).attr('alt', project.name);
            const description = $('<div class="description">').text(project.description);

            // Append image and description to the portfolio item
            projectItem.append(img, description);

            // Add a click event handler to navigate to the corresponding project
            projectItem.on('click', function () {
                // Hide login pop-up
                $('#login-container').hide();
                // Show the projects container
                $('#projects-container').fadeIn();
                // Display the corresponding project dynamically
                displayProject(index);
            });

            // Append the portfolio item to the projects container
            projectsContainer.append(projectItem);
        });
    }

    // Call the function to display all projects
    displayProjects();
});
