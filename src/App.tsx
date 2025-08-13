import { Button, IconButton, Stack, Typography } from "./shared";
import { useDragAndDrop } from "./shared/hooks";

function App() {
  const { options, selected, handleDragStart, handleDrop, onRemove, onReset } = useDragAndDrop();

  return (
    <Stack
      style={{
        maxWidth: "400px",
        margin: "0 auto",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        width: "100%",
        padding: "10px",
      }}
      spacing={1}
    >
      <Stack style={{ width: "100%", height: "100%" }} spacing={2}>
        {options.map((i) => (
          <Stack key={i} direction="row" alignItems="center" style={{ width: "100%" }} justifyContent="space-between">
            <Stack
              variant="paper"
              style={{ width: "40%", cursor: "grab" }}
              elevation={3}
              draggable
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop("Option " + i)}
              onDragStart={handleDragStart("Option " + i)}
            >
              <Typography variant="overline">Option {i}</Typography>
            </Stack>

            <Stack
              style={{ width: "20%", display: selected[i] ? "flex" : "none" }}
              direction="row"
              alignItems="center"
              justifyContent="center"
            >
              <IconButton variant="contained" onClick={() => onRemove(i)} color="error" style={{ color: "#fff" }}>
                X
              </IconButton>
            </Stack>

            <Stack
              style={{ width: "40%", cursor: "grab" }}
              variant="paper"
              elevation={3}
              draggable
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop("Variant " + i)}
              onDragStart={handleDragStart("Variant " + i)}
            >
              <Typography variant="overline">Variant {i}</Typography>
            </Stack>
          </Stack>
        ))}
      </Stack>

      <Button color="warning" variant="contained" fullWidth onClick={onReset}>
        Reset
      </Button>
    </Stack>
  );
}

export default App;
