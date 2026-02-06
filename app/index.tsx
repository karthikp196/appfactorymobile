import { ScrollView } from 'react-native';
import { YStack, XStack, styled } from 'tamagui';

import { Button, Text, Card } from '@/components/ui';

// --- Hero Section ---

function HeroSection() {
  return (
    <YStack
      alignItems="center"
      paddingTop="$10"
      paddingBottom="$6"
      paddingHorizontal="$4"
      backgroundColor="#f7f6f3"
    >
      <Text fontSize={48} fontWeight="bold" color="#1a1a1a" textAlign="center">
        Habitz
      </Text>
      <XStack alignItems="center" gap="$1" marginTop="$2">
        <Text fontSize={24}>&#10024;&#10024;</Text>
        <Text fontSize={28} fontWeight="bold" color="#1a1a1a">
          Show up today.
        </Text>
      </XStack>
      <Text fontSize={18} color="#999" marginTop="$2">
        Keep proof that you did.
      </Text>
      <Text fontSize={28} marginTop="$1">&#128081;</Text>
      <Button
        marginTop="$4"
        backgroundColor="#4a7c59"
        size="lg"
        borderRadius={28}
        paddingHorizontal="$8"
        pressStyle={{ backgroundColor: '#3d6649', opacity: 0.95 }}
      >
        <Text fontSize={16} fontWeight="600" color="white">
          Start Tracking
        </Text>
      </Button>
    </YStack>
  );
}

// --- Stats Grid ---

const StatCard = styled(Card, {
  flex: 1,
  padding: '$3',
  backgroundColor: '#fafaf8',
  borderColor: '#eee',
  elevation: 0,
});

function StatsGrid() {
  return (
    <YStack gap="$3" paddingHorizontal="$4">
      <XStack gap="$3">
        <StatCard>
          <XStack alignItems="center" gap="$1">
            <Text fontSize={16}>&#128293;</Text>
            <Text fontSize={11} fontWeight="600" color="#888" textTransform="uppercase">
              Current Streak
            </Text>
          </XStack>
          <Text fontSize={32} fontWeight="bold" color="#4a7c59" marginTop="$2">
            1 days
          </Text>
          <Text fontSize={12} color="#aaa">
            Consecutive perfect days
          </Text>
        </StatCard>

        <StatCard>
          <XStack alignItems="center" gap="$1">
            <Text fontSize={16}>&#9989;</Text>
            <Text fontSize={11} fontWeight="600" color="#888" textTransform="uppercase">
              Total Check-ins
            </Text>
          </XStack>
          <Text fontSize={32} fontWeight="bold" color="#4a7c59" marginTop="$2">
            43
          </Text>
          <Text fontSize={12} color="#aaa">
            All-time completions
          </Text>
        </StatCard>
      </XStack>

      <XStack gap="$3">
        <StatCard>
          <XStack alignItems="center" gap="$1">
            <Text fontSize={16}>&#128203;</Text>
            <Text fontSize={11} fontWeight="600" color="#888" textTransform="uppercase">
              Active Habits
            </Text>
          </XStack>
          <Text fontSize={32} fontWeight="bold" color="#4a7c59" marginTop="$2">
            7
          </Text>
          <Text fontSize={12} color="#aaa">
            Habits tracked
          </Text>
        </StatCard>

        <StatCard>
          <XStack alignItems="center" gap="$1">
            <Text fontSize={16}>&#128170;</Text>
            <Text fontSize={11} fontWeight="600" color="#888" textTransform="uppercase">
              Most Consistent
            </Text>
          </XStack>
          <Text fontSize={20} fontWeight="bold" color="#1a1a1a" marginTop="$2">
            Workout
          </Text>
          <Text fontSize={12} color="#aaa">
            7 days completed
          </Text>
        </StatCard>
      </XStack>
    </YStack>
  );
}

// --- Progress Insights Banner ---

function InsightsBanner() {
  return (
    <XStack
      marginHorizontal="$4"
      marginBottom="$3"
      backgroundColor="#fafaf8"
      borderRadius="$4"
      padding="$3"
      borderWidth={1}
      borderColor="#eee"
      alignItems="center"
      justifyContent="space-between"
    >
      <YStack flex={1} marginRight="$2">
        <XStack alignItems="center" gap="$1">
          <Text fontSize={16}>&#128202;</Text>
          <Text fontWeight="bold" fontSize={14} color="#1a1a1a">
            Progress Insights
          </Text>
        </XStack>
        <Text fontSize={12} color="#999" marginTop="$1">
          View your habit tracking analytics and achievements.
        </Text>
      </YStack>
      <XStack
        backgroundColor="#4a7c59"
        borderRadius={20}
        paddingHorizontal="$3"
        paddingVertical="$2"
        alignItems="center"
        gap="$1"
      >
        <Text fontSize={13} color="white">&#128279;</Text>
        <Text fontSize={13} fontWeight="600" color="white">
          Share
        </Text>
      </XStack>
    </XStack>
  );
}

// --- Weekly Completion ---

function ProgressBar({ percent, color }: { percent: number; color: string }) {
  return (
    <YStack
      height={8}
      backgroundColor="#eee"
      borderRadius={4}
      marginTop="$1"
      overflow="hidden"
    >
      <YStack
        height={8}
        borderRadius={4}
        backgroundColor={color}
        width={`${percent}%`}
      />
    </YStack>
  );
}

function WeeklyCompletion() {
  return (
    <Card marginHorizontal="$4" marginTop="$3" backgroundColor="#fafaf8" borderColor="#eee" elevation={0}>
      <XStack alignItems="center" gap="$1" marginBottom="$3">
        <Text fontSize={16}>&#128200;</Text>
        <Text fontWeight="bold" fontSize={16} color="#1a1a1a">
          Weekly Completion
        </Text>
      </XStack>

      <YStack gap="$3">
        <YStack>
          <XStack justifyContent="space-between">
            <Text fontSize={14} color="#1a1a1a">This Week</Text>
            <Text fontSize={14} color="#888">
              13/47 &middot; <Text fontWeight="bold" color="#1a1a1a">28%</Text>
            </Text>
          </XStack>
          <ProgressBar percent={28} color="#c0392b" />
        </YStack>

        <YStack>
          <XStack justifyContent="space-between">
            <Text fontSize={14} color="#1a1a1a">Last Week</Text>
            <Text fontSize={14} color="#888">
              23/42 &middot; <Text fontWeight="bold" color="#1a1a1a">55%</Text>
            </Text>
          </XStack>
          <ProgressBar percent={55} color="#4a7c59" />
        </YStack>
      </YStack>
    </Card>
  );
}

// --- Dashboard Header ---

function DashboardHeader() {
  return (
    <XStack
      marginHorizontal="$4"
      marginBottom="$3"
      paddingVertical="$3"
      alignItems="center"
      justifyContent="space-between"
    >
      <XStack alignItems="center" gap="$2">
        <Text fontSize={18} color="#999">&larr;</Text>
        <Text fontSize={18} fontWeight="bold" color="#1a1a1a">
          Habitz
        </Text>
      </XStack>
      <XStack
        backgroundColor="#f0f0ee"
        borderRadius={20}
        paddingHorizontal="$3"
        paddingVertical="$1.5"
        alignItems="center"
        gap="$2"
      >
        <YStack
          width={24}
          height={24}
          borderRadius={12}
          backgroundColor="#ccc"
          alignItems="center"
          justifyContent="center"
        >
          <Text fontSize={12}>&#128100;</Text>
        </YStack>
        <Text fontSize={13} fontWeight="500" color="#1a1a1a">
          karthik P
        </Text>
      </XStack>
    </XStack>
  );
}

// --- Main Screen ---

export default function FactoryHomeScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f7f6f3' }}>
      <HeroSection />

      <YStack
        backgroundColor="white"
        borderTopLeftRadius={16}
        borderTopRightRadius={16}
        marginTop="$4"
        paddingTop="$4"
        paddingBottom="$8"
      >
        <DashboardHeader />
        <InsightsBanner />
        <StatsGrid />
        <WeeklyCompletion />
      </YStack>
    </ScrollView>
  );
}
