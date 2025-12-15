import { Highlight, themes } from "prism-react-renderer";

const theme = themes.dracula;
const defaultProps = { theme };

export function JsonSchemaPreview({ jsonString }: { jsonString: string }) {
  const codeToHighlight = jsonString;
  return (
    <Highlight
      {...defaultProps}
      theme={theme}
      code={codeToHighlight}
      language="json"
    >
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre
          className={className}
          style={{
            ...style,
            textAlign: "left",
            margin: "1em 0",
            padding: "0.5em",
            overflow: "scroll",
          }}
        >
          {tokens.map((line, i) => (
            <div
              key={i}
              {...getLineProps({ line })}
              style={{ display: "table-row" }}
            >
              <span
                style={{
                  display: "table-cell",
                  textAlign: "right",
                  paddingRight: "1em",
                  userSelect: "none",
                  opacity: 0.5,
                }}
              >
                {i + 1}
              </span>

              <span style={{ display: "table-cell" }}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </span>
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  );
}
