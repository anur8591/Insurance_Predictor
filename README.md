# Insurance Predictor

### An End-to-End Machine Learning Project for Insurance Charges Prediction

Insurance Predictor is an end-to-end machine learning project that aims to predict individual insurance charges using machine learning.

The project currently covers data exploration, preprocessing, model training and evaluation using Linear Regression. The next stages involve developing a backend API, building an interactive frontend, containerizing the application with Docker and deploying it on AWS.

**Project Status: 🚧 In Progress**

---

## Project Overview

The objective of this project is to build a complete machine learning application that takes user-provided information and predicts insurance charges.

The project follows an end-to-end machine learning workflow:

1. Dataset collection and exploration.
2. Data cleaning and preprocessing.
3. Exploratory Data Analysis (EDA).
4. Machine learning model development.
5. Model evaluation and hosting.
6. Backend API development.
7. Frontend development.
8. Docker containerization.
9. Cloud deployment using AWS.

---

## Project Links

Explore the different stages of the project:

| Platform | Description | Link |
|---|---|---|
| GitHub | Complete project and source code | [Insurance Predictor](https://github.com/anur8591/Insurance_Predictor) |
| Kaggle Dataset | Insurance dataset | [View Dataset](https://www.kaggle.com/datasets/agntxx/insurance-prediction) |
| Kaggle Notebook | EDA and model training | [View Notebook](https://www.kaggle.com/datasets/agntxx/insurance-prediction/code?datasetId=14198621&sortBy=dateRun&tab=profile&excludeNonAccessedDatasources=false) |
| Hugging Face | Trained ML model | [View Model](https://huggingface.co/Anurag859/insurance_model) |

---

## Dataset Information

The project uses an insurance dataset containing 1,338 records and 13 columns.

The dataset includes demographic, lifestyle and insurance-related attributes.

### Features

- Age
- Sex
- BMI
- Children
- Smoker
- Region
- Claim Amount
- Past Consultations
- Number of Steps
- Hospital Expenditure
- Number of Past Hospitalizations
- Annual Salary

**Target Variable:** `charges`

The dataset is available on Kaggle.

[Explore the Insurance Prediction Dataset](https://www.kaggle.com/datasets/agntxx/insurance-prediction)

---

## Technologies Used

### Current Implementation

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Jupyter Notebook
- Joblib

### Planned Technologies

- Backend: FastAPI
- Frontend: To be finalized
- API Communication: REST API
- Containerization: Docker
- Cloud Deployment: AWS
- Version Control: Git and GitHub

*The planned technologies may change during development.*

---

## Current Implementation

### 1. Exploratory Data Analysis

Performed initial data inspection and statistical analysis to understand the dataset.

Activities include:

- Dataset structure and data type inspection.
- Missing-value identification and treatment.
- Statistical summary using Pandas.
- Distribution analysis.
- Box plot visualization.
- Outlier investigation.

### 2. Data Preprocessing

Prepared the dataset for machine learning.

Current preprocessing steps include:

- Handling missing values.
- Investigating and filtering selected outliers using the IQR method.
- Encoding categorical variables.
- Separating input features and target variable.

### 3. Model Development

A Linear Regression model was trained using Scikit-learn.

The dataset was split into training and testing sets using a 75:25 ratio with `random_state=42`.

### 4. Model Evaluation

The current notebook records the following experimental results:

| Evaluation Metric | Result |
|---|---:|
| R² Score | 0.9634 |
| RMSE | 762.19 |
| MSE | 580,939.45 |

These results reflect the current experimental workflow. Further validation and improvements are planned before production use.

---

## Project Development Roadmap

| Development Stage | Status |
|---|---|
| Dataset collection | ✅ Completed |
| Exploratory Data Analysis | ✅ Completed |
| Data preprocessing | ✅ Completed |
| Linear Regression training | ✅ Completed |
| Model evaluation | ✅ Completed |
| Model hosting on Hugging Face | ✅ Uploaded |
| Backend API development | ⏳ Planned |
| Frontend development | ⏳ Planned |
| Docker containerization | ⏳ Planned |
| AWS deployment | ⏳ Planned |
| End-to-end application testing | ⏳ Planned |

---

## Planned Application Architecture

The intended application workflow is:

```text
              User
               |
               v
         Frontend Interface
               |
               v
          Backend API
               |
               v
       Data Preprocessing
               |
               v
        Trained ML Model
               |
               v
       Insurance Prediction
               |
               v
        Result to Frontend
```

The application will allow users to enter relevant information, send it to the backend, generate a prediction using the trained model and display the predicted insurance charges.

The backend and frontend will eventually be packaged using Docker and deployed on AWS.

---

## Current Limitations

- The current implementation focuses on experimentation and model development.
- The model evaluation workflow requires further validation, including checking for preprocessing leakage.
- A complete reusable preprocessing and inference pipeline is not yet documented.
- The frontend and backend have not yet been developed.
- Production deployment has not yet been completed.

---

## Learning Objectives

This project is also a practical learning journey covering:

- Data analysis and visualization.
- Statistical analysis.
- Machine learning fundamentals.
- Regression modelling.
- Model evaluation.
- Backend API development.
- Frontend integration.
- Docker and containerization.
- Cloud deployment.

---

## Author

**Anurag Pal**

Aspiring Machine Learning Engineer, building practical projects in data science and machine learning.

Connect with me:

- GitHub: https://github.com/anur8591
- Kaggle: https://www.kaggle.com/agntxx
- Hugging Face: https://huggingface.co/Anurag859

---

**Note:** This project is actively under development. The repository will be updated as new components are implemented.
