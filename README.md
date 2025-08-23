# Calculator_Task

## [Task]()

## [Demo](https://huevicalculator.netlify.app/)

## How to run the app:

1. Clone this repo

```
$git clone git@github.com:BogukEvgeny/ToDoList.git
```

2. Open the directory in code editor
3. Run `$ npm install` to install all the dependencies
4. Run server with `$ npx json-server db.json` to run local server
5. Run app with `$ npm run dev` to run the app in your browser

## Additional scripts

-   `$ npm run build` builds the app for production to the `dist` folder

## Folders structure

```
📦src                             
 ┣ 📂data                      
    ┣ 📂hooks
       ┗ 📜generateId.ts
    ┣ 📂stores
       ┗ 📜index.ts
       ┗ 📜toDoSlice.ts
    ┣ 📜generateId.ts
    ┣ 📜store.ts
 ┣ 📂views                     
    ┣ 📂App
       ┗ 📜index.module.scss
       ┗ 📜index.tsx
    ┣ 📂componets
       ┣ 📂InputPlus
          ┗ 📜index.module.scss         
          ┗ 📜index.tsx         
       ┣ 📂InputTask
          ┗ 📜index.module.scss         
          ┗ 📜index.tsx            
       ┣ 📂TaskFilters
          ┗ 📜index.module.scss         
          ┗ 📜index.tsx            
    ┣ 📂styles
       ┗ 📜main.scss
       ┗ 📜text.scss
 ┣ 📜main.tsx
    
    
 index.hml
```

## Stack

-   HTML
-   CSS
-   TS
-   React
-   Vite
