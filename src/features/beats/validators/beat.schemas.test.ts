import { expect, test, describe } from "vitest";
import { parseBeatValidation } from "./beat.schemas";

describe("Validación de patron del nombre del beat", () => {
  test("Debe extraer los datos correctamente de un string válido", () => {
    const result = parseBeatValidation(
      "MidnightFeelings_@ibratt.wav_94Bpm_Em_25-05-07.mp3",
    );

    expect(result).toEqual({
      success: true,
      data: {
        name: "MidnightFeelings",
        producer: "ibratt.wav",
        bpm: 94,
        key: "Em",
        id: "25-05-07",
        ext: "mp3",
      },
    });
  });

  test("Acepta tonalidades con sostenido y bemol", () => {
    const sharp = parseBeatValidation(
      "Forthy_@ibratt.wav_94Bpm_F#m_25-08-21.mp3",
    );
    const flat = parseBeatValidation("25-8_@ibratt.wav_90Bpm_Bbm_250914.wav");

    expect(sharp).toMatchObject({ success: true, data: { key: "F#m" } });
    expect(flat).toMatchObject({
      success: true,
      data: { key: "Bbm", ext: "wav" },
    });
  });

  test("Debe retornar error si el nombre no sigue el esquema", () => {
    const result = parseBeatValidation(
      "MidnightFeelings_@ibratt.wav[9Bpm/Em][25-05-07]",
    );

    expect(result.success).toBe(false);
  });

  test("Debe retornar error si el BPM está fuera de rango", () => {
    const result = parseBeatValidation("Fast_@ibratt.wav_300Bpm_Em_1.mp3");

    expect(result.success).toBe(false);
  });
});
