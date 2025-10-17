import "./TabItem.css"

const TabItem=(props)=>{
    const {tabDetails,updateActiveTabId,isActive}=props;
    const {TabItemName,tabId}=tabDetails
    const activeTabClassName=isActive? "active-tab-btn": ''
    const onClickTabItem=()=>{
        updateActiveTabId(tabId)
    }
    return(
        <div className="tab-item-container">
            <button type="button"  onClick={onClickTabItem} className={`tab-btn ${activeTabClassName}`}>{TabItemName}</button>
        </div>
   )
}
export default TabItem