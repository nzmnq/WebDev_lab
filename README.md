# Laboratory Work 10: React.js - Redux: Shopping Cart Page

## Overview
The goal of this laboratory work is to integrate **Redux** (`redux` + `react-redux`) into the React.js application (**Variant 8: Helicopter**) and build the **Shopping Cart page** (`/cart`), while preserving all features from previous labs (REST API via `server.js` + `axios`, CRUD operations, URL-parameter filters on the Catalog page, CSS loading `Spinner`, and Context-based fleet state).

## Variant Specification (Variant 8)
- **Entity:** Helicopter
- **Attributes:**
  - `id` (number)
  - `name` (string)
  - `category` (string: `military`, `transport`, `rescue`, `civilian`)
  - `passengers` (number - passenger capacity)
  - `maxSpeed` (number - km/h)
  - `description` (string)
  - `image` (string)

## Lab 10 Requirements & Redux Implementation
- **Separated Redux Architecture (`src/redux/`):**
  - `src/redux/actionTypes.js` — Action type constants (`ADD_TO_CART`, `INCREMENT_QUANTITY`, `DECREMENT_QUANTITY`, `REMOVE_FROM_CART`, `CLEAR_CART`)
  - `src/redux/actions.js` — Pure action creators (`addToCart`, `incrementQuantity`, `decrementQuantity`, `removeFromCart`, `clearCart`)
  - `src/redux/reducers.js` — Pure `cartReducer` + `combineReducers` root reducer
  - `src/redux/selectors.js` — Store selectors (`selectCartItems`, `selectCartTotalCount`, `selectCartTotalPassengers`, `selectCartItemById`)
  - `src/redux/store.js` — Redux store with `localStorage` persistence (`myheli_cart_v1`) and `createAppStore` factory for tests
- **React-Redux Hooks (`useSelector` & `useDispatch`, no `connect()`):**
  - `src/index.js` wraps `<App />` with `<Provider store={store}>`.
  - `src/components/Header/Header.jsx` uses `useSelector` to display a live `Cart` badge count.
  - `src/pages/ItemPage/ItemPage.jsx` uses `useDispatch` and `useSelector` for the quantity stepper and **Add to cart** flow, displaying in-cart status and syncing CRUD deletions.
  - `src/pages/Cart/Cart.jsx` & `src/components/CartItem/CartItem.jsx` read cart items from the Redux store via `useSelector` and dispatch `+`, `−`, `Remove`, and `Clear Cart` actions via `useDispatch`.

## Lab 9 REST API & CRUD Features (Preserved)
- **Backend REST API (`server.js` + `data.json`):** Express.js REST server running on port `5001` (`http://localhost:5001/api`) with CORS enabled and JSON persistence in `data.json`:
  - `GET /api/helicopters` — Retrieve helicopters with optional URL query filters (`category`, `capacity`, `search`)
  - `GET /api/helicopters/count` — Retrieve count and total passenger capacity
  - `GET /api/helicopters/:id` — Retrieve a single helicopter by ID
  - `POST /api/helicopters` — Create a new helicopter record
  - `PUT /api/helicopters/:id` — Update an existing helicopter record
  - `DELETE /api/helicopters/:id` — Delete a helicopter record
- **Dedicated Axios API Layer (`src/api/helicoptersApi.js`):** All HTTP requests use `axios` with URL query parameters for catalog filtering.
- **Loading Spinner (`src/components/Spinner/`):** Pure CSS circular spinner (`load8` style) rendered while `GET` requests are in flight.
- **Full CRUD & State Sync (`src/context/HelicoptersContext.jsx`):** Supports Create (`/create`), Read (`/`, `/catalog`, `/item/:id`), Update (`/edit/:id`), and Delete (Item page) backed by `data.json`.

## Project Structure
```text
WebDev_lab/
├── public/
│   └── images/
├── src/
│   ├── api/
│   │   └── helicoptersApi.js
│   ├── components/
│   │   ├── ui/
│   │   │   ├── PrimaryButton/
│   │   │   ├── SecondaryButton/
│   │   │   └── Select/
│   │   ├── CardsGrid/
│   │   ├── CartItem/
│   │   ├── Footer/
│   │   ├── Header/
│   │   ├── HelicopterCard/
│   │   ├── HelicopterForm/
│   │   ├── Sidebar/
│   │   └── Spinner/
│   ├── context/
│   │   └── HelicoptersContext.jsx
│   ├── pages/
│   │   ├── Cart/
│   │   ├── Catalog/
│   │   ├── CreateHelicopter/
│   │   ├── EditHelicopter/
│   │   ├── Home/
│   │   └── ItemPage/
│   ├── redux/
│   │   ├── actionTypes.js
│   │   ├── actions.js
│   │   ├── cartRedux.test.js
│   │   ├── reducers.js
│   │   ├── selectors.js
│   │   └── store.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── index.js
├── data.json
├── package.json
├── server.js
└── README.md
```

## How to Run

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start both the REST API server and React frontend:**
   ```bash
   npm run dev
   ```
   Or run them in separate terminals:
   ```bash
   npm run server   # Starts Express REST API at http://localhost:5001
   npm start        # Starts React app at http://localhost:3000
   ```

3. **Run unit tests:**
   ```bash
   CI=true npm test
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```
