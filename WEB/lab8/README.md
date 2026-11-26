# Web Community — Lab 8

The site is now a Django project following the Lab 8 structure:

- `demo/` contains project configuration and root routes.
- `myapp/` contains the views and page routes.
- `myapp/templates/HTML/` contains the original HTML pages as Django templates.
- `myapp/static/` contains the CSS, JavaScript, and media assets.

## Run locally

```sh
python -m pip install -r requirements.txt
python manage.py runserver
```

Open `http://127.0.0.1:8000/` to view the home page directly. The optional loading screen is available at `/loading/`, and all menu pages are available through Django routes.
