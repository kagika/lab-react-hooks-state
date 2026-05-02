import React from 'react'

const DarkModeToggle = ({isDark, handleToggle} ) => {
  // TODO: Implement dark mode toggle logic
 
  return (
    <button onClick={handleToggle}>{isDark ? "Toggle to light mode" : "Toggle to dark mode"} {/* TODO: Update this text from Dark to Light dynamically */}</button>
  )
}

export default DarkModeToggle
