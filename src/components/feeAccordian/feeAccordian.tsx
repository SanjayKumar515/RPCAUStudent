import React, { useState, useMemo, useCallback, memo } from 'react';
import {
  View,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  StyleSheet,
  VirtualizedList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors, Fonts } from '../../constant';
import baseStyles from './styles';
import TextView from '../TextView/textView';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface AccordionProps {
  item: any[];
  showIndices?: number[];
  showHeader?: boolean;
  showTotal?: boolean;
  initialExpandedId?: string | null;
}

interface GroupedData {
  DegreeCycleName: string;
  items: any[];
  totalAmount: number;
  icarAmount: number;
  payableAmount: number;
  id: string;
}

// Memoized FeeItem component for better performance
const FeeItem = memo(({ feeItem, style }: { feeItem: any; style: any }) => (
  <View style={baseStyles.accordionChild}>
    <TextView
      style={[
        style.key,
        {
          color: feeItem?.IsPaid === 'N' ? '#000' : 'green',
          fontFamily: feeItem?.IsPaid === 'N' ? Fonts.SemiBold : Fonts.Bold,
        },
      ]}
    >
      {feeItem?.headname}
    </TextView>
    <TextView
      style={[
        style.value,
        {
          color: feeItem?.IsPaid === 'N' ? '#000' : 'green',
          fontFamily: feeItem?.IsPaid === 'N' ? Fonts.SemiBold : Fonts.Bold,
        },
      ]}
    >
      {feeItem?.amount}
    </TextView>
  </View>
));

// Memoized Total component
const TotalSection = memo(
  ({
    totalAmount,
    icarAmount,
    payableAmount,
    style,
  }: {
    totalAmount: number;
    icarAmount: number;
    payableAmount: number;
    style: any;
  }) => {
    return (
      <View style={styles.totalContainer}>
        <View style={[baseStyles.accordionTotalRow]}>
          <TextView style={[baseStyles.accordionItemKey, styles.totalText]}>
            Total Amount
          </TextView>
          <TextView style={[baseStyles.accordionItemValue, styles.totalAmount]}>
            {totalAmount}
          </TextView>
        </View>

        {icarAmount > 0 && (
          <View style={[baseStyles.accordionTotalRow, { marginTop: hp(1) }]}>
            <TextView
              style={[
                baseStyles.accordionItemKey,
                styles.totalText,
                { color: 'green' },
              ]}
            >
              ICAR Paid Amount
            </TextView>
            <TextView
              style={[
                baseStyles.accordionItemValue,
                styles.totalAmount,
                { color: 'green', fontWeight: 'bold' },
              ]}
            >
              {icarAmount}
            </TextView>
          </View>
        )}
        {payableAmount > 0 && (
          <View style={[baseStyles.accordionTotalRow, { marginTop: hp(1) }]}>
            <TextView
              style={[
                baseStyles.accordionItemKey,
                styles.totalText,
                { color: 'red' },
              ]}
            >
              Payable Amount
            </TextView>
            <TextView
              style={[
                baseStyles.accordionItemValue,
                styles.totalAmount,
                { color: 'red', fontWeight: 'bold' },
              ]}
            >
              {payableAmount}
            </TextView>
          </View>
        )}
      </View>
    );
  },
);

// Memoized Header component
const HeaderRow = memo(() => (
  <View style={[baseStyles.accordionChild, styles.headerRow]}>
    <TextView style={styles.headerText}>Fee Head</TextView>
    <TextView style={styles.headerText}>Amount</TextView>
  </View>
));

const FeeAccordian: React.FC<AccordionProps> = ({
  item,
  showIndices,
  showHeader = true,
  showTotal = true,
  initialExpandedId = null,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(
    initialExpandedId,
  );

  if (Platform.OS === 'android') {
    //@ts-ignore
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }

  // Optimized data grouping using Map for O(n) complexity
  const groupedData = useMemo(() => {
    // Use Map for O(1) lookups
    const groupMap = new Map<
      string,
      { items: any[]; total: number; icarAmount: number; payableAmount: number }
    >();

    // Single pass through data O(n)
    for (const curr of item) {
      const key = curr.DegreeCycleName || 'Other';
      const amount = parseFloat(curr.amount) || 0;

      if (!groupMap.has(key)) {
        groupMap.set(key, {
          items: [],
          total: 0,
          icarAmount: 0,
          payableAmount: 0,
        });
      }

      const group = groupMap.get(key)!;
      group.items.push(curr);
      if (curr.IsPaid === 'N') {
        group.total += amount;
      } else {
        group.icarAmount = amount;
      }
      group.payableAmount = group.total - group.icarAmount;
    }

    // Convert Map to array O(k) where k is number of groups
    const result = Array.from(groupMap.entries()).map(
      ([DegreeCycleName, { items, total, icarAmount, payableAmount }]) => ({
        DegreeCycleName,
        items,
        totalAmount: total,
        icarAmount,
        payableAmount,
        id: `${DegreeCycleName}-${items.length}`,
      }),
    );
    return result;
  }, [item]);

  const toggleExpand = useCallback((degreeCycleName: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(prevId =>
      prevId === degreeCycleName ? null : degreeCycleName,
    );
  }, []);

  const renderFeeDetails = useCallback(
    ({ item: feeItem, index }: { item: any; index: number }) => {
      if (showIndices && !showIndices.includes(index)) {
        return null;
      }
      return (
        <View key={index} style={styles.feeDetailsContainer}>
          <FeeItem
            feeItem={feeItem}
            style={{
              key: baseStyles.accordionItemKey,
              value: baseStyles.accordionItemValue,
            }}
          />
          <View style={styles.itemDivider} />
        </View>
      );
    },
    [showIndices],
  );

  const getItemCount = useCallback((data: any[]) => data.length, []);

  const getItem = useCallback((data: any[], index: number) => data[index], []);

  const renderAccordionItem = useCallback(
    ({ item: groupData }: { item: GroupedData }) => {
      const isExpanded = expandedId === groupData.DegreeCycleName;

      return (
        <View style={styles.accordionContainer}>
          {showHeader && (
            <TouchableOpacity
              style={[
                baseStyles.accordionRow,
                isExpanded && styles.expandedHeader,
              ]}
              onPress={() => toggleExpand(groupData.DegreeCycleName)}
            >
              <TextView style={baseStyles.accordionTitle}>
                {groupData.DegreeCycleName}
              </TextView>
              <Icon
                name={isExpanded ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                size={30}
                color={Colors.PRIMARY[100]}
              />
            </TouchableOpacity>
          )}
          {(isExpanded || !showHeader) && (
            <View style={styles.expandedContent}>
              <HeaderRow />
              <VirtualizedList
                data={groupData.items}
                renderItem={renderFeeDetails}
                keyExtractor={(item, index) =>
                  `${item.RequestedDate || ''}-${index}`
                }
                getItemCount={getItemCount}
                getItem={getItem}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                windowSize={5}
                removeClippedSubviews={true}
              />
              <TotalSection
                totalAmount={groupData.totalAmount}
                icarAmount={groupData.icarAmount}
                payableAmount={groupData.payableAmount}
                style={baseStyles}
              />
            </View>
          )}
        </View>
      );
    },
    [expandedId, showHeader, toggleExpand, renderFeeDetails],
  );

  return (
    <VirtualizedList
      data={groupedData}
      renderItem={renderAccordionItem}
      keyExtractor={item => item.id}
      getItemCount={getItemCount}
      getItem={getItem}
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={3}
      removeClippedSubviews={true}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  accordionContainer: {
    marginBottom: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  expandedHeader: {
    backgroundColor: '#f5f5f5',
  },
  accordionTitleCount: {
    fontSize: 12,
    color: '#666666',
    marginLeft: 4,
  },
  expandedContent: {
    padding: 8,
  },
  feeDetailsContainer: {
    marginBottom: 16,
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 8,
  },
  totalContainer: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    paddingVertical: 12,
    marginTop: 8,
  },
  totalText: {
    fontFamily: Fonts.Bold,
    fontSize: 14,
    color: 'blue',
  },
  totalAmount: {
    fontFamily: Fonts.Bold,
    fontSize: 15,
    color: 'blue',
  },

  headerRow: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 8,
    marginBottom: 8,
    borderRadius: 4,
  },
  headerText: {
    fontSize: 14,
    fontFamily: Fonts.Bold,
    color: Colors.PRIMARY[100],
  },
});

export default memo(FeeAccordian);
