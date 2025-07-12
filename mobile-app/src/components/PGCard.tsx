import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface PGCardProps {
  pg: {
    id: string;
    name: string;
    location: {
      address: string;
      city: string;
    };
    images: string[];
    rating: number;
    reviewCount: number;
    roomTypes: Array<{
      price: number;
      availableRooms: number;
    }>;
    amenities: {
      wifi?: boolean;
      parking?: boolean;
      food?: boolean;
      gym?: boolean;
      security?: boolean;
      powerBackup?: boolean;
    };
  };
  onPress: () => void;
}

const PGCard: React.FC<PGCardProps> = ({ pg, onPress }) => {
  const getMinPrice = () => {
    if (!pg.roomTypes || pg.roomTypes.length === 0) return 0;
    return Math.min(...pg.roomTypes.map(room => room.price || 0));
  };

  const getAvailableRooms = () => {
    if (!pg.roomTypes || pg.roomTypes.length === 0) return 0;
    return pg.roomTypes.reduce((total, room) => total + (room.availableRooms || 0), 0);
  };

  const getActiveAmenities = () => {
    return Object.entries(pg.amenities)
      .filter(([_, value]) => value)
      .map(([key, _]) => key)
      .slice(0, 4);
  };

  const getAmenityIcon = (amenity: string) => {
    const icons: { [key: string]: string } = {
      wifi: '📶',
      parking: '🚗',
      food: '🍽️',
      gym: '💪',
      security: '🛡️',
      powerBackup: '⚡',
    };
    return icons[amenity] || '✓';
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: pg.images[0] || 'https://via.placeholder.com/300x200' }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {pg.rating}</Text>
          <Text style={styles.reviewText}>({pg.reviewCount})</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Title and Location */}
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {pg.name}
          </Text>
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.location} numberOfLines={1}>
              {pg.location.address}, {pg.location.city}
            </Text>
          </View>
        </View>

        {/* Amenities */}
        <View style={styles.amenitiesContainer}>
          {getActiveAmenities().map((amenity) => (
            <View key={amenity} style={styles.amenityItem}>
              <Text style={styles.amenityIcon}>{getAmenityIcon(amenity)}</Text>
            </View>
          ))}
          {getActiveAmenities().length > 4 && (
            <Text style={styles.moreAmenities}>+{Object.values(pg.amenities).filter(Boolean).length - 4}</Text>
          )}
        </View>

        {/* Room Info */}
        <View style={styles.roomInfo}>
          <Text style={styles.roomTypes}>
            {pg.roomTypes.length} room type{pg.roomTypes.length > 1 ? 's' : ''}
          </Text>
          <Text style={styles.availability}>
            {getAvailableRooms()} rooms available
          </Text>
        </View>

        {/* Price and Action */}
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{(getMinPrice() || 0).toLocaleString()}</Text>
            <Text style={styles.priceUnit}>/month</Text>
            <Text style={styles.priceLabel}>Starting from</Text>
          </View>
          <View style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View Details</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.full,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  reviewText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },
  content: {
    padding: SPACING.md,
  },
  header: {
    marginBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    fontSize: FONT_SIZES.sm,
    marginRight: 4,
  },
  location: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    flex: 1,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  amenityItem: {
    marginRight: SPACING.sm,
  },
  amenityIcon: {
    fontSize: FONT_SIZES.md,
  },
  moreAmenities: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  roomInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  roomTypes: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  availability: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  priceUnit: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  priceLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  viewButton: {
    backgroundColor: COLORS.primary[600],
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
  },
  viewButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
  },
});

export default PGCard;