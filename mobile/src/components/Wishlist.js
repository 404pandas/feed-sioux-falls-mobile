import React, { memo } from 'react';
import { ScrollView, Share, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import Text from './Text';
import Button from './Button';
import Card from './Card';
import Lift from './Lift';
import { ORG } from '../config/org';
import { WISHLIST_ART, WISHLIST_ITEMS } from '../config/wishlist';
import { open } from '../screens/public/parts';
import { brand, cardStyle, lift, radii, spacing, typography } from '../theme/tokens';

const SHIP_TO = `${ORG.name}, ${ORG.pantry.address}`;
const SHAPES = { path: Path, rect: Rect, circle: Circle };
const GAP = 14;
const BAND_PADDING = 20; // Band's side padding, which the row scrolls through

function Art({ name }) {
  return (
    <Svg width={72} height={72} viewBox="0 0 64 64">
      <G fill="none" stroke={brand.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {(WISHLIST_ART[name] || []).map(([shape, props], i) => {
          const Shape = SHAPES[shape];
          return <Shape key={i} {...props} />;
        })}
      </G>
    </Svg>
  );
}

function WishCard({ item, width }) {
  return (
    <Lift offset={lift} radius={radii.lg} outerStyle={{ width }} style={styles.card}>
      <View style={styles.pic} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Art name={item.art} />
      </View>
      <View style={[styles.tag, item.top && { backgroundColor: brand.heart }]}>
        <Text style={{ fontSize: 14, fontWeight: '700', color: item.top ? brand.paper : brand.ink }}>{item.tag}</Text>
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={typography.bodyMuted}>{item.size}</Text>
      <Text style={styles.price}>{item.price}</Text>
      <Button
        title="Buy on the wish list"
        accessibilityLabel={`Buy on the wish list: ${item.name}`}
        small
        variant="coin"
        onPress={open(item.url || ORG.links.amazonWishlist)}
        style={{ marginTop: 'auto' }}
      />
    </Lift>
  );
}

// Swipeable row of the most needed things on the Amazon wish list - the
// website's Wishlist.jsx. Items and links live in config/wishlist.js.
// The address uses the phone's share sheet (which has Copy in it) because a
// clipboard module would need a new build instead of an over-the-air update.
function Wishlist() {
  const { width: screenWidth } = useWindowDimensions();
  // Narrow enough that the next card always peeks in, so it looks swipeable.
  const cardWidth = Math.min(260, Math.round(screenWidth * 0.72));

  return (
    <View style={{ marginBottom: spacing.xl }}>
      <Text style={[typography.h2, { marginBottom: spacing.xs }]} accessibilityRole="header">
        Send supplies straight to the pantry
      </Text>
      <Text style={[typography.body, { marginBottom: spacing.md }]}>
        Pick something from our Amazon wish list. It ships right to us and gets handed out on Saturday.
      </Text>

      <Card flat style={styles.ship}>
        <Text>Please ship to:</Text>
        <Text selectable style={{ fontWeight: '700', marginBottom: spacing.sm }}>
          {SHIP_TO}
        </Text>
        <Button
          title="Copy or share address"
          small
          variant="outline"
          onPress={() => Share.share({ message: SHIP_TO }).catch(() => {})}
          style={{ alignSelf: 'flex-start' }}
        />
      </Card>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={cardWidth + GAP}
        decelerationRate="fast"
        style={styles.row}
        contentContainerStyle={styles.rowContent}
      >
        {WISHLIST_ITEMS.map((item) => (
          <WishCard key={item.name} item={item} width={cardWidth} />
        ))}
      </ScrollView>

      <Button
        title="See the full wish list"
        iconRight="external"
        variant="accent"
        onPress={open(ORG.links.amazonWishlist)}
        style={{ alignSelf: 'flex-start', marginBottom: spacing.sm }}
      />
      <Text style={typography.bodyMuted}>
        Checkout happens on Amazon with your own account. Prices are approximate and can change.
      </Text>
    </View>
  );
}

export default memo(Wishlist);

const styles = StyleSheet.create({
  ship: { backgroundColor: brand.tealSoft, marginBottom: spacing.md },
  // Runs edge to edge, past the band's side padding.
  row: { marginHorizontal: -BAND_PADDING, marginBottom: spacing.md },
  rowContent: { gap: GAP, paddingHorizontal: BAND_PADDING },
  // flexGrow: every card is as tall as the tallest one in the row.
  card: { ...cardStyle, flexGrow: 1 },
  pic: {
    height: 96,
    borderRadius: radii.md,
    backgroundColor: brand.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 1,
    borderWidth: 2,
    borderColor: brand.ink,
    borderRadius: radii.pill,
    backgroundColor: brand.coin,
    marginBottom: 6,
  },
  name: { fontFamily: 'display', fontWeight: '600', fontSize: 21, lineHeight: 26 },
  price: { fontWeight: '700', marginTop: spacing.xs, marginBottom: 12 },
});
