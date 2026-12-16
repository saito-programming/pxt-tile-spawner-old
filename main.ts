//% color="#D83B01" icon="\uf1b2" block="敵スポーン管理"
namespace enemySpawner {

    /**
     * プレイヤー位置から左右5列より離れた敵スプライトをデスポーンし、スポーンタイルを復元します
     */
    //% block="画面外の敵をデスポーン 基準タイル $playerTilePos 出現タイル $spawnTileImg"
    export function despawnOffscreenEnemies(playerTilePos: tiles.Location, spawnTileImg: Image): void {
        const enemies = sprites.allOfKind(SpriteKind.Enemy);
        if (enemies.length <= 0) return;

        const col = playerTilePos.column;
        for (const enemySprite of enemies) {
            const enemyTile = enemySprite.tilemapLocation();
            const enemyCol = enemyTile.column;
            if (enemyCol < col - 5 || enemyCol > col + 5) {
                despawnEnemy(enemySprite, spawnTileImg);
            }
        }
    }

    /**
     * 対象スプライトのタイルマップ位置から左右5列の範囲で、指定した出現タイルを検出します（見つからない場合は (-1, -1)）
     */
    //% block="敵出現タイルを検出 対象スプライト $targetSprite 出現タイル $spawnTileImg 走査行数 $scanRange"
    //% targetSprite.shadow=sprites variable="mySprite"
    //% spawnTileImg.shadow=tileset_tile_picker
    //% scanRange.defl=10
    export function findSpawnTile(targetSprite: Sprite, spawnTileImg: Image, scanRange: number): tiles.Location {
        if (!targetSprite) {
            return tiles.getTileLocation(-1, -1);
        }
        const playerTilePos = targetSprite.tilemapLocation();
        if (scanRange > 0) {
            for (let row = 0; row < scanRange; row++) {
                const rightTile = tiles.getTileLocation(playerTilePos.column + 5, row);
                if (tiles.tileAtLocationEquals(rightTile, spawnTileImg)) {
                    return rightTile;
                }

                const leftTile = tiles.getTileLocation(playerTilePos.column - 5, row);
                if (tiles.tileAtLocationEquals(leftTile, spawnTileImg)) {
                    return leftTile;
                }
            }
        }
        return tiles.getTileLocation(-1, -1);
    }

    /**
     * 指定タイル上の出現タイルを透明にし、敵スプライトを生成して配置します
     */
    //% block="敵をスポーン 画像 $enemySpriteImg タイル位置 $enemyTilePos"
    export function spawnEnemy(enemySpriteImg: Image, enemyTilePos: tiles.Location): Sprite {
        tiles.setTileAt(enemyTilePos, assets.tile`transparency16`);
        const enemySprite = sprites.create(enemySpriteImg, SpriteKind.Enemy);
        tiles.placeOnTile(enemySprite, enemyTilePos);
        return enemySprite;
    }

    /**
     * 指定した敵スプライトを削除し、元のタイルに出現タイルを戻します
     */
    //% block="敵をデスポーン 対象 $targetSprite 出現タイル $spawnTileImg"
    export function despawnEnemy(targetSprite: Sprite, spawnTileImg: Image): void {
        const loc = targetSprite.tilemapLocation();
        tiles.setTileAt(loc, spawnTileImg);
        sprites.destroy(targetSprite);
    }
}