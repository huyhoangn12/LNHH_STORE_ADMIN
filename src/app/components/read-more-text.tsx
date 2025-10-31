import React, { useState } from "react";
import { Typography, Box } from "@mui/material";

const ReadMoreText: React.FC<{ text: string; maxChars?: number }> = ({
  text,
  maxChars = 100,
}) => {
  const [expanded, setExpanded] = useState(false);
  const displayText = expanded ? text : text.slice(0, maxChars);

  return (
    <Box>
      <Typography variant="body2" color={"black"}>
        {displayText}
        {!expanded && text.length > maxChars ? "..." : ""}
      </Typography>
      {text.length > maxChars && (
        <p onClick={() => setExpanded(!expanded)} style={{ cursor: "pointer" }}>
          {expanded ? "Read less" : "Read more"}
        </p>
      )}
    </Box>
  );
};

export default ReadMoreText;
