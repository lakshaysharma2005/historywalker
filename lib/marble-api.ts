const BASE_URL = 'https://api.worldlabs.ai';
const API_KEY = process.env.WLT_API_KEY!;

function headers(extra: Record<string, string> = {}) {
  return {
    'WLT-Api-Key': API_KEY,
    'Content-Type': 'application/json',
    ...extra,
  };
}

export interface GenerateWorldOptions {
  display_name: string;
  world_prompt: string;
  image_uri?: string;
  media_asset_id?: string;
}

export interface OperationResponse {
  operation_id: string;
  done: boolean;
  error?: { message: string };
  metadata?: { progress?: number; world_id?: string };
  response?: {
    world_id: string;
    display_name: string;
    world_marble_url: string;
    assets?: {
      thumbnail_url?: string;
      caption?: string;
    };
  };
}

export interface PrepareUploadResponse {
  media_asset: { media_asset_id: string };
  upload_info: {
    upload_url: string;
    upload_method: string;
    required_headers: Record<string, string>;
  };
}

export async function prepareUpload(fileName: string): Promise<PrepareUploadResponse> {
  const res = await fetch(`${BASE_URL}/marble/v1/media-assets:prepare_upload`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      file_name: fileName,
      kind: 'image',
      extension: 'jpg',
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`prepare_upload failed ${res.status}: ${text}`);
  }
  return res.json();
}

export async function uploadImage(
  uploadUrl: string,
  uploadMethod: string,
  requiredHeaders: Record<string, string>,
  imageBuffer: Buffer
): Promise<void> {
  const res = await fetch(uploadUrl, {
    method: uploadMethod,
    headers: {
      'Content-Type': 'image/jpeg',
      ...requiredHeaders,
    },
    body: imageBuffer as unknown as BodyInit,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`image upload failed ${res.status}: ${text}`);
  }
}

export async function generateWorld(opts: GenerateWorldOptions): Promise<string> {
  let world_prompt: unknown;

  if (opts.image_uri) {
    world_prompt = {
      type: 'image',
      image_prompt: {
        source: 'uri',
        uri: opts.image_uri,
      },
      text_prompt: opts.world_prompt,
    };
  } else if (opts.media_asset_id) {
    world_prompt = {
      type: 'image',
      image_prompt: {
        source: 'media_asset',
        media_asset_id: opts.media_asset_id,
      },
      text_prompt: opts.world_prompt,
    };
  } else {
    world_prompt = {
      type: 'text',
      text_prompt: opts.world_prompt,
    };
  }

  const res = await fetch(`${BASE_URL}/marble/v1/worlds:generate`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({
      display_name: opts.display_name.slice(0, 64),
      model: 'Marble 0.1-mini',
      world_prompt,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`worlds:generate failed ${res.status}: ${text}`);
  }

  const data: OperationResponse = await res.json();
  return data.operation_id;
}

export async function pollOperation(operationId: string): Promise<OperationResponse> {
  const res = await fetch(`${BASE_URL}/marble/v1/operations/${operationId}`, {
    headers: headers(),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`poll operation failed ${res.status}: ${text}`);
  }
  return res.json();
}

export async function waitForWorld(
  operationId: string,
  onProgress?: (pct: number) => void,
  timeoutMs = 120_000
): Promise<OperationResponse['response']> {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    const op = await pollOperation(operationId);

    if (op.error) throw new Error(op.error.message);

    if (op.metadata?.progress !== undefined && onProgress) {
      onProgress(op.metadata.progress);
    }

    if (op.done) return op.response;

    await new Promise(r => setTimeout(r, 5000));
  }

  throw new Error('World generation timed out after 120s');
}
