# Python pipeline

The reusable machine-learning code is in this package:

- `config.py` contains model settings and project-root-relative data and artifact paths.
- `preprocessing.py` loads and prepares the housing data.
- `train.py` trains and evaluates the configured model.
- `inference.py` loads a saved model and predicts house prices.
- `housing.py` contains the original self-contained model script.

Run commands from the repository root:

```bash
python -m src.train
python -m src.inference
```

The training pipeline reads `data/raw/Housing.csv` and creates `models/` for the trained model and scaler.
