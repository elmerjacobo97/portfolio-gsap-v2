import { readFile } from "node:fs/promises";
import path from "node:path";

// iOS Safari renders `Content-Disposition: inline` PDFs in its viewer instead of
// downloading them, even with the `download` attribute. Serving the file as an
// octet-stream from a dedicated URL forces the save prompt without breaking the
// inline preview the resource cards and guides use.
export async function GET(
	_request: Request,
	{ params }: { params: Promise<{ file: string }> },
) {
	const { file } = await params;

	if (!/^[a-z0-9-]+\.pdf$/.test(file)) {
		return new Response("Not found", { status: 404 });
	}

	try {
		const data = await readFile(
			path.join(process.cwd(), "public", "resources", file),
		);

		return new Response(new Uint8Array(data), {
			headers: {
				"Content-Type": "application/octet-stream",
				"Content-Disposition": `attachment; filename="${file}"`,
				"Cache-Control": "public, max-age=31536000, immutable",
			},
		});
	} catch {
		return new Response("Not found", { status: 404 });
	}
}
