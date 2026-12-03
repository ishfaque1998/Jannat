# A Little Love Story — Flask romantic proposal website 💗

## Run locally
1. Install Python 3.10+.
2. Open a terminal in this folder.
3. (Optional) Create a virtual environment: `python -m venv .venv`
4. Activate it: Windows `.venv\\Scripts\\activate` | macOS/Linux `source .venv/bin/activate`
5. Install dependencies: `pip install -r requirements.txt`
6. Start: `python app.py`
7. Visit `http://127.0.0.1:5000`.

## Personalize
- Edit the love letter and proposal wording in `templates/index.html`.
- Replace `static/images/memory-1.svg`, `memory-2.svg`, `memory-3.svg` with your photos. Update the matching image file extensions in `templates/index.html`.
- Add an MP3 you have permission to use as `static/music/your-song.mp3`. Audio starts only after the visitor taps Play; mobile browsers block autoplay.

## Deploy to Render for a shareable HTTPS link
1. Upload this project to a GitHub repository (do not upload `.venv`).
2. In Render, choose **New → Web Service** and connect the repository.
3. Build command: `pip install -r requirements.txt`
4. Start command: `gunicorn app:app`
5. Choose an available plan, then deploy. Render will provide a public HTTPS URL to share.
6. Free-tier availability, sleeping behaviour and limits can change. The first visit may take a little longer if the service has been idle.

## Notes
The site does not save visitor answers or collect personal information. Anyone with the public link can access the page, so only publish photos and text you are comfortable sharing.
