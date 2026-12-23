# House Price Prediction

A house price prediction mini project with a Jupyter notebook, a reusable Python training pipeline, and a small static website.

## Project layout

```text
data/raw/       Housing dataset
images/         Project plots and images
notebooks/      Exploratory analysis
src/            Training, preprocessing, and prediction code
WEBSITE/        Static home page and price estimator
models/         Generated model artifacts (created during training)
```

## Run the Python pipeline

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Train and save the model:

```bash
python -m src.train
```

Run the inference example after training:

```bash
python -m src.inference
```

The dataset is read from `data/raw/Housing.csv`. Model files are written to `models/`.

## Open the website

Open `WEBSITE/Housing_front.html` in a browser and select **Try the predictor**. The static estimator uses the example coefficients from the notebook; it does not load the Python model artifacts.

## Requirements

Python dependencies are listed in `requirements.txt`. The website uses plain HTML, CSS, and JavaScript.
