import "@testing-library/jest-dom/vitest";
import { server } from "./src/mocks/server";

beforeAll(() => server.listen());

afterAll(() => server.close());
