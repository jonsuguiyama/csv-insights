import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CsvUploader } from "./csv-uploader";

function makeFile(name: string, content: string, type = "text/csv") {
  return new File([content], name, { type });
}

function getDropzone() {
  // The component's dashed-border wrapper is the drop target; grabbing it
  // by its child <input> keeps this resilient to copy changes.
  return document.querySelector('input[type="file"]')!.parentElement!;
}

describe("CsvUploader", () => {
  it("rejects a non-csv file dropped onto the dropzone", async () => {
    // A real OS file picker filters by the input's `accept` attribute, so
    // this validation branch only ever runs for drag-and-drop (which isn't
    // restricted the same way) - exercise it via fireEvent.drop instead of
    // userEvent.upload on the input.
    const onLoad = vi.fn();
    render(<CsvUploader onLoad={onLoad} />);

    const file = makeFile("data.txt", "a,b\n1,2", "text/plain");

    fireEvent.drop(getDropzone(), { dataTransfer: { files: [file] } });

    expect(
      await screen.findByText(/please choose a \.csv file/i)
    ).toBeInTheDocument();
    expect(onLoad).not.toHaveBeenCalled();
  });

  it("rejects a .csv file larger than 5MB", async () => {
    const onLoad = vi.fn();
    render(<CsvUploader onLoad={onLoad} />);

    const realInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    const file = makeFile("big.csv", "a,b\n1,2");
    // Fake the size instead of allocating a real multi-MB string.
    Object.defineProperty(file, "size", { value: 6 * 1024 * 1024 });

    await userEvent.upload(realInput, file);

    expect(
      await screen.findByText(/larger than 5mb/i)
    ).toBeInTheDocument();
    expect(onLoad).not.toHaveBeenCalled();
  });

  it("rejects a valid-looking csv with no data rows", async () => {
    const onLoad = vi.fn();
    render(<CsvUploader onLoad={onLoad} />);

    const realInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    const file = makeFile("empty.csv", "a,b\n");

    await userEvent.upload(realInput, file);

    expect(
      await screen.findByText(/doesn't seem to contain any rows/i)
    ).toBeInTheDocument();
    expect(onLoad).not.toHaveBeenCalled();
  });

  it("parses a valid csv and calls onLoad with the result", async () => {
    const onLoad = vi.fn();
    render(<CsvUploader onLoad={onLoad} />);

    const realInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    const file = makeFile("data.csv", "name,amount\nAlice,10\nBob,20");

    await userEvent.upload(realInput, file);

    await waitFor(() => expect(onLoad).toHaveBeenCalledTimes(1));
    const parsed = onLoad.mock.calls[0][0];
    expect(parsed.fileName).toBe("data.csv");
    expect(parsed.rowCount).toBe(2);
  });
});
