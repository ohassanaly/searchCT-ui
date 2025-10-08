import React, {useState} from "react";
import "./SearchResult.css"

export const SearchResult = ({result}) => {
    return (<div className="search-result" 
    onClick={(e) => alert(`Detailed text : ${result.doc_text}`)}
    >
        {result.id} {result.distance}</div>
    );
}