# Insurance Predictor

### An End-to-End Machine Learning Project for Insurance Charges Prediction

Insurance Predictor is an end-to-end machine learning project that predicts individual insurance charges using a trained Linear Regression model.

The project combines data analysis, machine learning, a FastAPI backend, and a React + TypeScript frontend to create an interactive insurance prediction application.

**Project Status: Prototype Completed | Further Improvements Planned**

---

## Project Overview

The objective of this project is to develop a complete machine learning application that accepts user-provided information and predicts estimated insurance charges.

The project covers:

1. Dataset collection and exploration.
2. Data cleaning and preprocessing.
3. Exploratory Data Analysis (EDA).
4. Machine learning model development.
5. Model evaluation.
6. Model serialization using Joblib.
7. Backend API development using FastAPI.
8. Frontend development using React and TypeScript.
9. Frontend-backend integration.

Future improvements include Docker containerization, cloud deployment, and further model validation.

---

## Project Links

| Platform | Description | Link |
|---|---|---|
| GitHub | Complete project and source code | [Insurance Predictor](https://github.com/anur8591/Insurance_Predictor) |
| Kaggle | Insurance prediction dataset | [View Dataset](https://www.kaggle.com/datasets/agntxx/insurance-prediction) |
| Kaggle | EDA and model training notebook | [View Notebook](https://www.kaggle.com/datasets/agntxx/insurance-prediction/code?datasetId=14198621&sortBy=dateRun&tab=profile&excludeNonAccessedDatasources=false) |
| Hugging Face | Trained machine learning model | **Model URL to be added** |

---

## Technologies Used

### Machine Learning and Data Analysis

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Jupyter Notebook
- Joblib

### Backend

- FastAPI
- Pydantic
- Uvicorn
- Python

### Frontend

- React
- TypeScript
- Vite
- HTML
- CSS

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Hugging Face
- Kaggle

### Planned Technologies

- Docker
- AWS

---

## Dataset Information

The project uses an insurance prediction dataset available on Kaggle.

The dataset contains demographic, lifestyle, medical, and financial information.

### Input Features

| Feature | Description |
|---|---|
| age | Individual's age |
| sex | Gender |
| bmi | Body Mass Index |
| children | Number of children |
| smoker | Smoking status |
| Claim_Amount | Insurance claim amount |
| past_consultations | Number of past consultations |
| num_of_steps | Number of steps |
| Hospital_expenditure | Hospital expenditure |
| NUmber_of_past_hospitalizations | Number of past hospitalizations |
| Anual_Salary | Annual salary |
| region | Residential region |

**Target Variable:** `charges`

The original dataset is available here:

[Explore the Kaggle Dataset](https://www.kaggle.com/datasets/agntxx/insurance-prediction)

The notebook's processed dataset contains 881 records in the statistical summary.

---

## Machine Learning Model

A Linear Regression model was developed using Scikit-learn.

### Model Development Workflow

1. Data inspection and exploration.
2. Handling missing values.
3. Outlier investigation and selected filtering using the IQR method.
4. Encoding categorical variables.
5. Splitting features and target variables.
6. Training the Linear Regression model.
7. Evaluating model performance.
8. Saving the trained model using Joblib.

### Model Evaluation

The current notebook records the following experimental results:

| Evaluation Metric | Result |
|---|---:|
| R² Score | 0.9634 |
| RMSE | 762.19 |
| MSE | 580,939.45 |

These results represent the current experimental workflow and should not be interpreted as guaranteed real-world prediction accuracy.

---

## Backend Development – FastAPI

The backend is developed using FastAPI.

It loads the trained machine learning model and categorical encoders, accepts user information through a REST API, processes the input, and returns a prediction.

### API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| POST | `/predict` | Predict insurance charges |

### Prediction Workflow

1. Receive user input as JSON.
2. Validate input using Pydantic.
3. Convert input into a Pandas DataFrame.
4. Encode categorical variables.
5. Pass processed data to the trained model.
6. Return the predicted insurance charges as JSON.

### Example API Request

```json
{
  "age": 40,
  "sex": "male",
  "bmi": 32.3,
  "children": 2,
  "smoker": "no",
  "Claim_Amount": 39980.35771,
  "past_consultations": 15,
  "num_of_steps": 887615,
  "Hospital_expenditure": 2504109.173,
  "NUmber_of_past_hospitalizations": 1,
  "Anual_Salary": 109438105,
  "region": "northwest"
}
```

### Example API Response

```json
{
  "prediction": 7655.27
}
```

The response above is an example from the current model, not a guaranteed result for every input.

---

## Frontend Development – React + TypeScript

The frontend is developed using React, TypeScript, and Vite.

It provides an interactive form where users can enter demographic, medical, and financial information.

### Frontend Features

- Insurance prediction form.
- User input handling using React state.
- Type-safe form data using TypeScript interfaces.
- Input validation.
- API communication using the Fetch API.
- Loading state while generating predictions.
- Display of prediction results.
- Error handling for API requests.

### Frontend-Backend Communication

The frontend sends a POST request containing JSON data to the FastAPI `/predict` endpoint.

The backend processes the request and returns the prediction, which is displayed on the frontend.

---

## Project Structure

```text
Insurance_Predictor/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
├── experiment.ipynb
├── insurance_data.csv
├── insurance_model.joblib
├── label_encoders.joblib
├── main.py
├── requirements.txt
├── .gitignore
└── README.md
```

**Note:** The dataset and serialized model files are excluded from Git tracking. They must be obtained separately before running the application.

---

## Installation and Setup

Follow these instructions to set up the project on a new machine.

### Prerequisites

Install the following:

- Python
- Node.js and npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/anur8591/Insurance_Predictor.git

cd Insurance_Predictor
```

### 2. Set Up the Python Environment

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

### 3. Obtain the Dataset and Model Files

The following files are required by the backend:

```text
insurance_data.csv
insurance_model.joblib
label_encoders.joblib
```

Download the dataset from Kaggle:

[Insurance Prediction Dataset](https://www.kaggle.com/datasets/agntxx/insurance-prediction)

Download the trained model and encoders using the model hosting link below.

**Hugging Face Model Repository:**

`[ADD YOUR HUGGING FACE MODEL URL HERE]`

Place the downloaded files in the project root directory.

Ensure the filenames match those expected by `main.py`.

### 4. Start the FastAPI Backend

From the project root directory:

```bash
uvicorn main:app --reload
```

The backend should be available at:

`http://127.0.0.1:8000`

Open the interactive API documentation:

`http://127.0.0.1:8000/docs`

### 5. Set Up the React Frontend

Open another terminal:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend should be available at:

`http://localhost:5173`

Keep both backend and frontend servers running while using the application.

---

## Current Application Architecture

```text
                 USER
                   |
                   v
          React + TypeScript
              Frontend
                   |
                   v
             Fetch API
                   |
                   v
             FastAPI
              Backend
                   |
                   v
         Input Validation
              Pydantic
                   |
                   v
        Data Preprocessing
         Label Encoding
                   |
                   v
        Linear Regression
             ML Model
                   |
                   v
         Insurance Prediction
                   |
                   v
          JSON Response
                   |
                   v
          React Frontend
                   |
                   v
          Display Result
```

---

## Current Limitations

- The dataset is intended for machine learning practice and experimentation.
- Model performance requires further validation on independent real-world data.
- The current implementation uses Linear Regression.
- The model's predictions depend on the numerical ranges and distributions present in the training dataset.
- Some financial feature values, particularly annual salary, have unusually large scales in the dataset.
- The current preprocessing and model inference workflow requires further improvement and documentation.
- Predictions should not be treated as actual insurance quotations or financial advice.

---

## Future Development Roadmap

| Development Stage | Status |
|---|---|
| Dataset collection | Completed |
| Exploratory Data Analysis | Completed |
| Data preprocessing | Completed |
| Linear Regression training | Completed |
| Model evaluation | Completed |
| Model hosting | Uploaded |
| FastAPI backend | Completed |
| React + TypeScript frontend | Completed |
| Frontend-backend integration | Completed |
| Improved input validation | Planned |
| Reusable preprocessing pipeline | Planned |
| Docker containerization | Planned |
| AWS cloud deployment | Planned |
| Additional model experimentation | Planned |
| End-to-end testing and optimization | Planned |

---

## Learning Objectives

This project demonstrates practical experience with:

- Data analysis and visualization.
- Statistical analysis.
- Machine learning fundamentals.
- Regression modelling.
- Model evaluation.
- Data preprocessing.
- Model serialization.
- REST API development.
- React and TypeScript.
- Frontend-backend integration.
- Version control using Git and GitHub.
- Deployment concepts.

---

## Author

**Anurag Pal**

Aspiring Machine Learning Engineer interested in Artificial Intelligence, Data Science, and full-stack machine learning applications.

Connect with me:

- GitHub: https://github.com/anur8591
- Kaggle: https://www.kaggle.com/agntxx
- Hugging Face: https://huggingface.co/Anurag859

---

**Note:** This project is an educational machine learning prototype. Future updates will focus on improving the model, strengthening validation, and deploying the application.
