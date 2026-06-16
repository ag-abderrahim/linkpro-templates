# LinkPro Templates

LinkPro Templates is a lightweight frontend development kit used to create custom LinkPro profile templates.

This package is designed for HTML/CSS/JavaScript developers who want to create new LinkPro designs without access to the main Laravel application.

## What's Included

* LinkPro CSS framework
* JavaScript utilities
* Font Awesome integration
* Sample assets and images
* Example templates
* Starter template for new designs


## Requirements

* HTML5
* CSS3
* JavaScript
* Responsive design
* No Laravel knowledge required
# Getting Started

## Installation

Clone the repository to your local machine:

```bash
git clone https://github.com/your-username/linkpro-templates.git
```

## Creating a New Template

### 1. Review Existing Templates

Open the existing template files (`template1.html`, `template2.html`, etc.) to understand how LinkPro templates are structured.

### 2. Create a New Template

Create a new HTML file and name it according to the template's purpose.

Examples:

* `medical.html`
* `restaurant.html`
* `lawyer.html`
* `fitness.html`
* `real-estate.html`

### 3. Start From an Existing Template

Copy the content of any existing template and use it as the starting point for your new design.

### 4. Add a Background Class

All template backgrounds must be defined inside:

```text
css/linkPro-Style.css
```

Example:

```css
.bg-medical {
    background: linear-gradient(135deg, #0d6efd, #20c997);
    min-height: 100vh;
}
```

Then apply the class to the body:

```html
<body class="bg-medical">
```

### 5. Add Custom Styles

Any template-specific CSS should be added to:

```text
css/linkPro-Style.css
```

Avoid creating additional CSS files unless necessary.

### 6. Test Your Template

Before submitting:

* Verify responsive design on mobile and desktop.
* Check all animations.
* Verify all buttons and links display correctly.
* Ensure Font Awesome icons render properly.

### 7. Submit Your Work

Once your template is completed:

1. Commit your changes.
2. Push them to your branch.
3. Create a Pull Request in this repository.

Your template will then be reviewed and integrated into the LinkPro platform.

