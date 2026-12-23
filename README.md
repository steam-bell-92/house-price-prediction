# House Price Prediction

## Problem Statement

Housing attributes such as area, rooms, and parking availability make price estimation difficult without a consistent preprocessing and training workflow.

## Solution

**Problem:** Raw house records need transformation and repeatable model training.

**Solution:** The project uses a Python preprocessing and training pipeline with linear or elastic-net regression and includes a static estimator interface.

## Project Structure

```text
house-price-prediction/
├── code/
│   ├── README.md
│   ├── __init__.py
│   ├── config.py
│   ├── inference.py
│   ├── model.ipynb
│   ├── model.py
│   ├── preprocessing.py
│   └── train.py
├── data/
│   ├── Housing.csv
│   └── images/
├── web/
│   ├── Housing.html
│   ├── Housing_front.html
│   ├── Housing_script.js
│   └── Housing_style.css
├── .gitignore
├── LICENSE.md
├── README.md
└── requirements.txt
```

## Tech Stack

- Python, pandas, NumPy
- scikit-learn, joblib
- matplotlib, seaborn, Plotly
- HTML, CSS, JavaScript

## Usage

```bash
python -m pip install -r requirements.txt
python -m code.train
python -m code.inference
python -m http.server 8000 --directory web
```

Open `http://localhost:8000/Housing_front.html` for the static interface.

## License

Licensed under the MIT License. See [LICENSE.md](LICENSE.md).
