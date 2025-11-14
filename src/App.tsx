import { useState } from "react";
import "./App.css";

interface Page {
  name: string;
  id: number;
  checked: boolean;
}

function App() {
  const [pages, setPages] = useState<Page[]>([
    { id: 1, name: "Page 1", checked: false },
    { id: 2, name: "Page 2", checked: false },
    { id: 3, name: "Page 3", checked: false },
    { id: 4, name: "Page 4", checked: false },
  ]);
  const [allPagesChecked, setAllPagesChecked] = useState(false);
  const [partialPagesChecked, setPartialPagesChecked] = useState(false);

  const handleAllPagesToggle = () => {
    const newCheckedState = partialPagesChecked ? true : !allPagesChecked;
    setAllPagesChecked(newCheckedState);
    if (partialPagesChecked) setPartialPagesChecked(false);
    setPages(
      pages.map((page: Page) => ({ ...page, checked: newCheckedState }))
    );
  };

  const handlePageToggle = (index: number) => {
    const updatedPages = pages.map((item: Page) => ({
      ...item,
      checked: item.id == index ? !item.checked : item.checked,
    }));

    const newAllPagesSelected = updatedPages.every(
      (page: Page) => page.checked
    );
    setAllPagesChecked(newAllPagesSelected);
    setPartialPagesChecked(
      newAllPagesSelected
        ? false
        : updatedPages.some((page: Page) => page.checked)
    );
    setPages(updatedPages);
  };

  return (
    <>
      <div className="app-container">
        <div className="page-selector">
          {/* All Pages checkbox */}
          <div className="checkbox-item">
            <label htmlFor="all-pages">
              <span className="checkbox-label">All pages</span>
              <input
                type="checkbox"
                id="all-pages"
                checked={partialPagesChecked || allPagesChecked}
                onChange={handleAllPagesToggle}
              />

              {partialPagesChecked ? (
                <span className="custom-partial-checkbox"></span>
              ) : (
                <span className="custom-checkbox"></span>
              )}
            </label>
          </div>
          <div className="divider"></div>
          {/* Individual Page Checkboxes */}
          {pages.map((page: Page) => (
            <div key={page.id} className="checkbox-item">
              <label htmlFor={`page-${page.id}`}>
                <span className="checkbox-label">{page.name}</span>
                <input
                  type="checkbox"
                  id={`page-${page.id}`}
                  checked={page.checked}
                  onChange={() => handlePageToggle(page.id)}
                />
                <span className={`custom-checkbox`}></span>
              </label>
            </div>
          ))}

          <div className="divider"></div>
          {/* Done Button */}
          <button className="done-button">Done</button>
        </div>
      </div>
    </>
  );
}

export default App;
