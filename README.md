# Web development laboratory works

Ten laboratory works for the Web Development course. Each one is in its own folder with its own README. Labs 1 and 2 are a landing page; labs 3 to 10 build a helicopter catalog, first in plain JavaScript and then in React.

## Variant

Variant 8, entity: helicopter. Labs 3 to 10 use these attributes: name, description, max speed (km/h) and passenger capacity. Later labs add a category and an image.

## Labs

| Folder | Topic | Stack |
| --- | --- | --- |
| [lab1](lab1) | Static landing page | HTML, CSS |
| [lab2](lab2) | Responsive layout, burger menu, CSS animations | HTML, CSS, JavaScript |
| [lab3](lab3) | Catalog view page: search, sorting, total capacity | JavaScript |
| [lab4](lab4) | Create and edit pages with form validation | JavaScript |
| [lab5](lab5) | REST API with data stored in `data.json` | JavaScript, Express |
| [lab6](lab6) | Home page in React | React |
| [lab7](lab7) | Catalog page and routing | React, React Router |
| [lab8](lab8) | Item page, create page, catalog filters, shared state in Context | React, React Router |
| [lab9](lab9) | React app connected to the REST API | React, axios, Express |
| [lab10](lab10) | Shopping cart page | React, Redux, axios, Express |

## Running a lab

The labs are independent, so install dependencies inside the folder of the lab you want to run.

Labs 1 to 4 have no dependencies. Serve the folder and open `data/index.html`:

```bash
cd lab1
python3 -m http.server 5500
```

Then go to `http://localhost:5500/data/index.html`.

Lab 5 needs the API server on port 3000. The pages are served separately, the same way as in labs 1 to 4:

```bash
cd lab5
npm install
npm start
```

Labs 6 to 8 are React apps on port 3000:

```bash
cd lab8
npm install --legacy-peer-deps
npm start
```

Labs 9 and 10 start the API (port 5001) and the React app (port 3000) with one command:

```bash
cd lab10
npm install --legacy-peer-deps
npm run dev
```

Lab 10 also has unit tests for the cart: `CI=true npm test`.

## History

Each lab was developed in its own branch (`lab1` to `lab10`) and then imported here with its commits. To see the original history of a lab, run `git log origin/lab10`.
