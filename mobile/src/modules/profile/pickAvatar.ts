import * as ImagePicker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";

export type AvatarSource = "library" | "camera";

const AVATAR_SIZE = 512;

/**
 * Abre a galeria ou a câmera, recorta a imagem em quadrado,
 * redimensiona para 512px e devolve um data URI JPEG pronto para a API.
 * Retorna null se o usuário cancelar.
 */
export async function pickAvatar(
  source: AvatarSource,
): Promise<string | null> {
  if (source === "camera") {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      throw new Error(
        "Permita o acesso à câmera nas configurações do aparelho.",
      );
    }
  }

  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ["images"],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 1,
  };

  const result =
    source === "camera"
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);

  const asset = result.canceled ? null : result.assets?.[0];

  if (!asset) return null;

  const context = ImageManipulator.manipulate(asset.uri);

  // Garante o formato quadrado mesmo quando o recorte nativo não está disponível (web).
  if (asset.width && asset.height && asset.width !== asset.height) {
    const side = Math.min(asset.width, asset.height);

    context.crop({
      originX: Math.round((asset.width - side) / 2),
      originY: Math.round((asset.height - side) / 2),
      width: side,
      height: side,
    });
  }

  context.resize({ width: AVATAR_SIZE, height: AVATAR_SIZE });

  const image = await context.renderAsync();
  const saved = await image.saveAsync({
    base64: true,
    compress: 0.75,
    format: SaveFormat.JPEG,
  });

  if (!saved.base64) {
    throw new Error("Não foi possível processar a imagem selecionada.");
  }

  return `data:image/jpeg;base64,${saved.base64}`;
}
