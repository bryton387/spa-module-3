# Portfolio Platform SPA

A simple React single page application for showcasing projects. The app lets a user add projects, search projects, and view them in a clean layout similar to the provided mockup.

## Features

- Landing page with a project list
- Add project form
- Search projects feature
- Remove project feature
- Responsive layout
- Simple component structure

## Component Tree

```text
App
|- Header
|- ProjectForm
|- SearchBar
`- ProjectList
   |- ProjectCard
   `- ProjectListEmpty
```

## State And Props

- `App` stores the main `projects` state and the `searchTerm` state.
- `App` passes `onAddProject` to `ProjectForm` so the child component can send new project data back up.
- `App` passes `searchTerm` and `onSearchChange` to `SearchBar`.
- `App` passes the filtered project array to `ProjectList`.
- `ProjectList` passes each individual `project` object to `ProjectCard`.

## Getting Started

```bash
npm install
npm run dev
```

## Notes

This project uses a simple component tree and basic React state management to meet the lab requirements clearly.
